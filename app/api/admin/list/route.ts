import { NextResponse } from "next/server";
import { prisma } from "../../../prisma";

export async function GET() {
  const orgs = await prisma.organization.findMany({
    include: { city: true, type: true },
    orderBy: { name: "asc" },
  });
  return NextResponse.json(orgs);
}