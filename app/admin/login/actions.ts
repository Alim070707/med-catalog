"use server";
import { redirect } from "next/navigation";
import { prisma } from "../../../prisma/db";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

export async function login(formData: FormData) {
  const login = formData.get("login")?.toString() ?? "";
  const password = formData.get("password")?.toString() ?? "";
  const user = await prisma.adminUser.findUnique({ where: { login } });
  if (!user) redirect("/admin/login?error=1");
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) redirect("/admin/login?error=1");
  const c = await cookies();
  c.set("admin_session", "ok", {
    httpOnly: true,
    path: "/",
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  redirect("/admin");
}