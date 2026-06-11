import { NextRequest, NextResponse } from "next/server";
import {
  authCookie,
  createSessionCookieValue,
  validateAdminCredentials
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { email?: string; password?: string };
  const email = body.email ?? "";
  const password = body.password ?? "";

  if (!(await validateAdminCredentials(email, password))) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: authCookie.name,
    value: await createSessionCookieValue(email),
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: authCookie.maxAge
  });

  return response;
}
