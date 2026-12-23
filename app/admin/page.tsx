import Link from "next/link";
import { prisma } from "../prisma";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const c = await cookies();
  if (c.get("admin_session")?.value !== "ok") redirect("/admin/login");

  const orgs = await prisma.organization.findMany({
    include: { city: true, type: true },
    orderBy: { name: "asc" },
  });

  return (
    <main className="max-w-5xl mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-6">Админ-панель</h1>
      <Link href="/admin/new" className="text-white rounded-lg px-4 py-2 inline-block mb-4" style={{ background: "var(--accent)" }}>
        + Добавить организацию
      </Link>

      <ul className="grid gap-3">
        {orgs.map((o) => (
          <li key={o.id} className="border rounded-xl p-4 flex justify-between items-center" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
            <div>
              <p className="font-semibold">{o.name}</p>
              <p className="text-sm" style={{ color: "var(--muted)" }}>{o.type.name} · {o.city.name} · {o.status}</p>
            </div>
            <div className="flex items-center gap-4">
              <Link href={"/admin/" + o.id} className="underline" style={{ color: "var(--accent)" }}>Редактировать</Link>
              <form action="/api/admin/delete" method="post">
                <input type="hidden" name="id" value={o.id} />
                <button type="submit" className="underline text-sm" style={{ color: "#dc2626" }}>Удалить</button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}