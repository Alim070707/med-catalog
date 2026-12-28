import Link from "next/link";
import { prisma } from "@/prisma/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

async function addBranch(formData: FormData) {
  "use server";
  const c = await cookies();
  if (c.get("admin_session")?.value !== "ok") redirect("/admin/login");

  const orgId = Number(formData.get("orgId"));
  const address = formData.get("address")?.toString().trim() ?? "";
  const rawPhone = formData.get("phone")?.toString() ?? "";
  const phone = rawPhone.replace(/[^\d+()\-\s]/g, "").trim();
  const schedule = formData.get("schedule")?.toString().trim() ?? "";

  if (!orgId || !address) return;

  await prisma.branch.create({
    data: {
      organizationId: orgId,
      address,
      phone: phone || null,
      schedule: schedule || null,
      isMain: false,
    },
  });

  revalidatePath("/admin/" + orgId + "/branches");
}

async function deleteBranch(formData: FormData) {
  "use server";
  const c = await cookies();
  if (c.get("admin_session")?.value !== "ok") redirect("/admin/login");

  const branchId = Number(formData.get("branchId"));
  const orgId = Number(formData.get("orgId"));
  if (branchId) {
    await prisma.branch.delete({ where: { id: branchId } });
  }
  revalidatePath("/admin/" + orgId + "/branches");
}

export default async function BranchesPage({ params }: { params: Promise<{ id: string }> }) {
  const c = await cookies();
  if (c.get("admin_session")?.value !== "ok") redirect("/admin/login");

  const { id } = await params;
  const orgId = Number(id);

  const org = await prisma.organization.findUnique({
    where: { id: orgId },
    include: { branches: { orderBy: { id: "asc" } } },
  });

  if (!org) {
    return (
      <main className="max-w-3xl mx-auto p-4 md:p-8">
        <p>Организация не найдена.</p>
        <Link href="/admin" className="underline" style={{ color: "var(--accent)" }}>
          ← Назад в админку
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto p-4 md:p-8">
      <Link href={"/admin/" + org.id} className="text-sm" style={{ color: "var(--accent)" }}>
        ← Назад к организации
      </Link>

      <h1 className="text-2xl font-bold mt-3 mb-2">Филиалы: {org.name}</h1>
      <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>
        Всего филиалов: {org.branches.length}
      </p>

      <ul className="grid gap-3 mb-8">
        {org.branches.map((b) => (
          <li
            key={b.id}
            className="border rounded-xl p-4"
            style={{ background: "var(--card)", borderColor: "var(--border)" }}
          >
            <p className="font-semibold">{b.address}</p>
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              Телефон: {b.phone || "не указан"}
            </p>
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              График: {b.schedule || "не указан"}
            </p>
            {b.isMain && (
              <span
                className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full"
                style={{ background: "#dbeafe", color: "#1e40af" }}
              >
                Основной
              </span>
            )}
            <form action={deleteBranch} className="mt-2">
              <input type="hidden" name="branchId" value={b.id} />
              <input type="hidden" name="orgId" value={org.id} />
              <button type="submit" className="text-sm underline" style={{ color: "#dc2626" }}>
                Удалить филиал
              </button>
            </form>
          </li>
        ))}
        {org.branches.length === 0 && (
          <li className="text-sm" style={{ color: "var(--muted)" }}>
            Филиалов пока нет.
          </li>
        )}
      </ul>

      <h2 className="text-lg font-bold mb-3">Добавить филиал</h2>
      <form
        action={addBranch}
        className="grid gap-3 p-5 rounded-2xl border"
        style={{ background: "var(--card)", borderColor: "var(--border)" }}
      >
        <input type="hidden" name="orgId" value={org.id} />
        <label className="text-sm">
          Адрес *
          <input
            name="address"
            required
            placeholder="г. Нальчик, ул. Ленина, 1"
            className="border rounded-lg px-3 py-2 w-full mt-1"
            style={{ borderColor: "var(--border)" }}
          />
        </label>
        <label className="text-sm">
          Телефон
          <input
            name="phone"
            type="tel"
            placeholder="+7 (8662) 00-00-00"
            pattern="[0-9+()\-\s]{5,25}"
            title="Введите номер телефона (цифры, +, скобки, дефис, пробел)"
            className="border rounded-lg px-3 py-2 w-full mt-1"
            style={{ borderColor: "var(--border)" }}
          />
        </label>
        <label className="text-sm">
          График работы
          <input
            name="schedule"
            placeholder="Пн–Пт 08:00–17:00"
            className="border rounded-lg px-3 py-2 w-full mt-1"
            style={{ borderColor: "var(--border)" }}
          />
        </label>
        <div>
          <button
            type="submit"
            className="text-white rounded-lg px-5 py-2"
            style={{ background: "var(--accent)" }}
          >
            Добавить филиал
          </button>
        </div>
      </form>
    </main>
  );
}