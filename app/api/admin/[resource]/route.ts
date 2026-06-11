import { NextRequest, NextResponse } from "next/server";
import {
  createResource,
  deleteResource,
  listResource,
  updateResource
} from "@/lib/db";
import { isAdminRequest } from "@/lib/auth";
import { getAdminResourceConfig } from "@/lib/resource-config";

type Context = {
  params: Promise<{ resource: string }>;
};

async function getConfig(context: Context) {
  const { resource } = await context.params;
  return getAdminResourceConfig(resource);
}

async function guard(request: NextRequest) {
  if (!(await isAdminRequest(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return null;
}

export async function GET(request: NextRequest, context: Context) {
  const blocked = await guard(request);
  if (blocked) {
    return blocked;
  }

  const config = await getConfig(context);
  if (!config) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  const items = await listResource(config.table);
  return NextResponse.json({ items });
}

export async function POST(request: NextRequest, context: Context) {
  const blocked = await guard(request);
  if (blocked) {
    return blocked;
  }

  const config = await getConfig(context);
  if (!config) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  const item = await createResource(config.table, await request.json());
  return NextResponse.json({ item }, { status: 201 });
}

export async function PUT(request: NextRequest, context: Context) {
  const blocked = await guard(request);
  if (blocked) {
    return blocked;
  }

  const config = await getConfig(context);
  const id = request.nextUrl.searchParams.get("id");
  if (!config || !id) {
    return NextResponse.json({ error: "Missing resource or id" }, { status: 400 });
  }

  const item = await updateResource(config.table, id, await request.json());
  if (!item) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ item });
}

export async function DELETE(request: NextRequest, context: Context) {
  const blocked = await guard(request);
  if (blocked) {
    return blocked;
  }

  const config = await getConfig(context);
  const id = request.nextUrl.searchParams.get("id");
  if (!config || !id) {
    return NextResponse.json({ error: "Missing resource or id" }, { status: 400 });
  }

  await deleteResource(config.table, id);
  return NextResponse.json({ ok: true });
}
