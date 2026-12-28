import { NextResponse } from "next/server";
import { prisma } from "../../../prisma";

export async function DELETE(req: Request) {
  const url = new URL(req.url);
  const id = Number(url.searchParams.get("id"));
  if (id) await prisma.organization.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}