import Link from "next/link";
import { prisma } from "../../prisma";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminEditClient from "./AdminEditClient";

export default async function AdminEditPage({ params }: { params: Promise<{ id: string }> }) {
  const c = await cookies();
  if (c.get("admin_session")?.value !== "ok") redirect("/admin/login");

  const { id } = await params;
  const isNew = id === "new";
  const org = isNew ? null : await prisma.organization.findUnique({ where: { id: Number(id) }, include: { branches: true } });
  const [cities, types] = await Promise.all([
    prisma.city.findMany({ orderBy: { name: "asc" } }),
    prisma.orgType.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <main className="max-w-3xl mx-auto p-4 md:p-8">
      <Link href="/admin" className="text-sm" style={{ color: "var(--accent)" }}>← Назад в админку</Link>
      <h1 className="text-2xl font-bold mt-3 mb-6">{isNew ? "Новая организация" : "Редактирование: " + (org?.name ?? "")}</h1>
      <AdminEditClient id={id} org={org} cities={cities} types={types} />
    </main>
  );
}