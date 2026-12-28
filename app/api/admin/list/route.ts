import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "../../../prisma";

export async function GET() {
  const c = await cookies();
  if (c.get("admin_session")?.value !== "ok") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const orgs = await prisma.organization.findMany({
    include: { city: true, type: true },
    orderBy: { name: "asc" },
  });
  return NextResponse.json(orgs);
}