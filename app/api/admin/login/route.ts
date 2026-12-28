import { NextResponse } from "next/server";
import { prisma } from "../../../prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  const { login, password } = await req.json();
  const user = await prisma.adminUser.findUnique({ where: { login } });
  if (!user) return NextResponse.json({ error: "bad" }, { status: 401 });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return NextResponse.json({ error: "bad" }, { status: 401 });
  return NextResponse.json({ ok: true });
}