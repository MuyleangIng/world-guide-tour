import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";

const COOKIE_NAME = "wtg_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

type AuthEnv = {
  ADMIN_EMAIL?: unknown;
  ADMIN_PASSWORD?: unknown;
  SESSION_SECRET?: unknown;
};

async function getCloudflareEnv(): Promise<AuthEnv> {
  try {
    const mod = (await import("@opennextjs/cloudflare")) as unknown as {
      getCloudflareContext?: (...args: unknown[]) => unknown;
    };

    const contextValue = mod.getCloudflareContext?.({ async: true });
    const context =
      contextValue &&
      typeof (contextValue as Promise<unknown>).then === "function"
        ? await contextValue
        : contextValue;

    return ((context as { env?: AuthEnv } | undefined)?.env ?? {}) as AuthEnv;
  } catch {
    return {};
  }
}

function stringEnvValue(value: unknown, fallback: string) {
  return typeof value === "string" && value.length > 0 ? value : fallback;
}

async function getAuthEnv() {
  const cloudflareEnv = await getCloudflareEnv();

  return {
    adminEmail: stringEnvValue(
      cloudflareEnv.ADMIN_EMAIL ?? process.env.ADMIN_EMAIL,
      "admin@example.com"
    ),
    adminPassword: stringEnvValue(
      cloudflareEnv.ADMIN_PASSWORD ?? process.env.ADMIN_PASSWORD,
      "change-this-password"
    ),
    sessionSecret: stringEnvValue(
      cloudflareEnv.SESSION_SECRET ?? process.env.SESSION_SECRET,
      "change-this-long-random-secret"
    )
  };
}

function bytesToBase64Url(bytes: Uint8Array) {
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function stringToBase64Url(value: string) {
  return bytesToBase64Url(new TextEncoder().encode(value));
}

function base64UrlToString(value: string) {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(padded.padEnd(Math.ceil(padded.length / 4) * 4, "="));
  return Array.from(binary)
    .map((char) => String.fromCharCode(char.charCodeAt(0)))
    .join("");
}

async function sign(value: string) {
  const { sessionSecret } = await getAuthEnv();
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(sessionSecret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(value)
  );
  return bytesToBase64Url(new Uint8Array(signature));
}

export async function validateAdminCredentials(email: string, password: string) {
  const { adminEmail, adminPassword } = await getAuthEnv();

  return (
    email.trim().toLowerCase() === adminEmail.trim().toLowerCase() &&
    password === adminPassword
  );
}

export async function createSessionCookieValue(email: string) {
  const payload = stringToBase64Url(
    JSON.stringify({
      email,
      createdAt: Date.now()
    })
  );
  const signature = await sign(payload);
  return `${payload}.${signature}`;
}

export async function verifySessionCookie(value?: string) {
  if (!value) {
    return false;
  }

  const [payload, signature] = value.split(".");
  if (!payload || !signature) {
    return false;
  }

  const expected = await sign(payload);
  if (expected !== signature) {
    return false;
  }

  try {
    const session = JSON.parse(base64UrlToString(payload)) as {
      email?: string;
      createdAt?: number;
    };
    const isExpired =
      !session.createdAt ||
      Date.now() - session.createdAt > SESSION_TTL_SECONDS * 1000;

    const { adminEmail } = await getAuthEnv();

    return session.email?.trim().toLowerCase() === adminEmail.trim().toLowerCase() && !isExpired;
  } catch {
    return false;
  }
}

export async function isAdminRequest(request: NextRequest) {
  return verifySessionCookie(request.cookies.get(COOKIE_NAME)?.value);
}

export async function isAdminFromCookies() {
  const cookieStore = await cookies();
  return verifySessionCookie(cookieStore.get(COOKIE_NAME)?.value);
}

export async function requireAdmin() {
  const isAdmin = await isAdminFromCookies();
  if (!isAdmin) {
    redirect("/admin/login");
  }
}

export const authCookie = {
  name: COOKIE_NAME,
  maxAge: SESSION_TTL_SECONDS
};
