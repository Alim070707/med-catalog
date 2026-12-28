import Link from "next/link";
import { prisma } from "../../prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

async function save(formData: FormData) {
  "use server";
  const c = await cookies();
  if (c.get("admin_session")?.value !== "ok") redirect("/admin/login");

  const id = formData.get("id")?.toString();
  const name = formData.get("name")?.toString().trim() ?? "";
  const description = formData.get("description")?.toString().trim() ?? "";
  const typeId = Number(formData.get("typeId"));
  const cityId = Number(formData.get("cityId"));
  const rawPhone = formData.get("phone")?.toString() ?? "";
  const phone = rawPhone.replace(/[^\d+()\-\s]/g, "").trim();
  const status = formData.get("status")?.toString() ?? "DRAFT";

  const errors: string[] = [];
  if (!name) errors.push("название");
  if (!typeId) errors.push("тип организации");
  if (!cityId) errors.push("город");

  if (status === "PUBLISHED") {
    if (id) {
      const branchesCount = await prisma.branch.count({ where: { organizationId: Number(id) } });
      if (branchesCount === 0) errors.push("хотя бы один адрес (филиал)");
    } else {
      errors.push("хотя бы один адрес (сначала сохраните черновик, затем добавьте филиал)");
    }
  }

  if (errors.length > 0) {
    const msg = encodeURIComponent("Не заполнены обязательные поля: " + errors.join(", "));
    redirect("/admin/" + (id || "new") + "?error=" + msg);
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

  revalidatePath("/admin");
  redirect("/admin?toast=" + encodeURIComponent("Сохранено: " + name));
}

export default async function AdminEditPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const c = await cookies();
  if (c.get("admin_session")?.value !== "ok") redirect("/admin/login");

  const { id } = await params;
  const { error } = await searchParams;
  const isNew = id === "new";
  const org = isNew
    ? null
    : await prisma.organization.findUnique({ where: { id: Number(id) }, include: { branches: true } });

  const [cities, types] = await Promise.all([
    prisma.city.findMany({ orderBy: { name: "asc" } }),
    prisma.orgType.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <main className="max-w-3xl mx-auto p-4 md:p-8">
      <Link href="/admin" className="text-sm" style={{ color: "var(--accent)" }}>
        ← Назад в админку
      </Link>

      <h1 className="text-2xl font-bold mt-3 mb-6">
        {isNew ? "Новая организация" : "Редактирование: " + (org?.name ?? "")}
      </h1>

      {error && (
        <div
          className="mb-4 rounded-xl px-4 py-3 text-sm"
          style={{ background: "#fee2e2", color: "#991b1b" }}
        >
          {error}
        </div>
      )}

      <form
        action={save}
        className="grid gap-3 p-5 rounded-2xl border"
        style={{ background: "var(--card)", borderColor: "var(--border)" }}
      >
        <input type="hidden" name="id" value={isNew ? "" : id} />

        <label className="text-sm">
          Название
          <input
            name="name"
            defaultValue={org?.name ?? ""}
            required
            className="border rounded-lg px-3 py-2 w-full mt-1"
            style={{ borderColor: "var(--border)" }}
          />
        </label>

        <label className="text-sm">
          Описание
          <textarea
            name="description"
            defaultValue={org?.description ?? ""}
            className="border rounded-lg px-3 py-2 w-full mt-1"
            style={{ borderColor: "var(--border)" }}
          />
        </label>

        <div className="grid gap-3 md:grid-cols-2">
          <label className="text-sm">
            Тип
            <select
              name="typeId"
              defaultValue={org?.typeId ?? ""}
              required
              className="border rounded-lg px-3 py-2 w-full mt-1"
              style={{ borderColor: "var(--border)" }}
            >
              <option value="">Выберите тип</option>
              {types.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm">
            Город
            <select
              name="cityId"
              defaultValue={org?.cityId ?? ""}
              required
              className="border rounded-lg px-3 py-2 w-full mt-1"
              style={{ borderColor: "var(--border)" }}
            >
              <option value="">Выберите город</option>
              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <label className="text-sm">
            Телефон
            <input
              name="phone"
              type="tel"
              defaultValue={org?.phone ?? ""}
              placeholder="+7 (8662) 00-00-00"
              pattern="[0-9+()\-\s]{5,25}"
              title="Введите номер телефона (цифры, +, скобки, дефис, пробел)"
              className="border rounded-lg px-3 py-2 w-full mt-1"
              style={{ borderColor: "var(--border)" }}
            />
          </label>

          <label className="text-sm">
            Статус
            <select
              name="status"
              defaultValue={org?.status ?? "DRAFT"}
              className="border rounded-lg px-3 py-2 w-full mt-1"
              style={{ borderColor: "var(--border)" }}
            >
              <option value="DRAFT">Черновик</option>
              <option value="PUBLISHED">Опубликовано</option>
              <option value="UNPUBLISHED">Снято с публикации</option>
            </select>
          </label>
        </div>

        {org && (
          <div className="text-sm" style={{ color: "var(--muted)" }}>
            Филиалов: {org.branches.length}.{" "}
            <Link href={"/admin/" + org.id + "/branches"} className="underline" style={{ color: "var(--accent)" }}>
              Управлять филиалами
            </Link>
          </div>
        )}

        <div>
          <button
            type="submit"
            className="text-white rounded-lg px-5 py-2"
            style={{ background: "var(--accent)" }}
          >
            Сохранить
          </button>
        </div>
      </form>
    </main>
  );
}