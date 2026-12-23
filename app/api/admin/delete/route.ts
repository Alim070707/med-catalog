import { NextResponse } from "next/server";
import { prisma } from "../../../prisma";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const c = await cookies();
  if (c.get("admin_session")?.value !== "ok") {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  const data = await req.formData();
  const id = Number(data.get("id"));
  if (id) {
    await prisma.organization.delete({ where: { id } });
  }

  return NextResponse.redirect(new URL("/admin", req.url));
}