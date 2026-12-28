import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "../../../prisma";

export async function DELETE(req: Request) {
  const c = await cookies();
  if (c.get("admin_session")?.value !== "ok") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const url = new URL(req.url);
  const id = Number(url.searchParams.get("id"));
  if (id) await prisma.organization.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}