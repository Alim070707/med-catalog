import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(req: Request) {
  const c = await cookies();
  c.delete("admin_session");
  return NextResponse.redirect(new URL("/", req.url));
}