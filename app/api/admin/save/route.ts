import { NextResponse } from "next/server";
import { prisma } from "../../../prisma";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const c = await cookies();
  if (c.get("admin_session")?.value !== "ok") {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  const data = await req.formData();
  const id = data.get("id")?.toString();
  const name = data.get("name")?.toString() ?? "";
  const description = data.get("description")?.toString() ?? "";
  const typeId = Number(data.get("typeId"));
  const cityId = Number(data.get("cityId"));
  const phone = data.get("phone")?.toString() ?? "";
  const status = data.get("status")?.toString() ?? "DRAFT";

  if (!name || !typeId || !cityId) {
    return NextResponse.redirect(new URL("/admin?error=required", req.url));
  }

  if (id) {
    await prisma.organization.update({
      where: { id: Number(id) },
      data: { name, description, typeId, cityId, phone, status: status as any },
    });
  } else {
    const slug = "org-" + Date.now();
    await prisma.organization.create({
      data: { name, slug, description, typeId, cityId, phone, status: status as any },
    });
  }

  const res = NextResponse.redirect(new URL("/admin", req.url));
  res.cookies.set("admin_session", "ok", { httpOnly: true, path: "/" });
  return res;
}