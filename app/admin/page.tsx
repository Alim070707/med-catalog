"use client";
import { useEffect, useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

type Org = {
  id: number;
  name: string;
  slug: string;
  status: "DRAFT" | "PUBLISHED" | "UNPUBLISHED";
  phone?: string | null;
  type?: { name: string };
  city?: { name: string };
};

const statusMeta: Record<string, { label: string; bg: string; color: string }> = {
  PUBLISHED: { label: "Опубликовано", bg: "#dcfce7", color: "#166534" },
  DRAFT: { label: "Черновик", bg: "#f3f4f6", color: "#374151" },
  UNPUBLISHED: { label: "Снято с публикации", bg: "#fee2e2", color: "#991b1b" },
};

function AdminPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const toast = searchParams.get("toast");

  const [orgs, setOrgs] = useState<Org[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    fetch("/api/admin/list")
      .then((r) => {
        if (r.status === 401) {
          router.replace("/admin/login");
          return null;
        }
        return r.json();
      })
      .then((data) => {
        if (data) setOrgs(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [router]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return orgs.filter((o) => {
      const matchQ = !query || o.name.toLowerCase().includes(query);
      const matchS = statusFilter === "ALL" || o.status === statusFilter;
      return matchQ && matchS;
    });
  }, [orgs, q, statusFilter]);

  const counts = useMemo(() => {
    return {
      total: orgs.length,
      published: orgs.filter((o) => o.status === "PUBLISHED").length,
      draft: orgs.filter((o) => o.status === "DRAFT").length,
      unpublished: orgs.filter((o) => o.status === "UNPUBLISHED").length,
    };
  }, [orgs]);

  if (loading) return <main className="p-8">Загрузка...</main>;

  return (
    <main className="max-w-5xl mx-auto p-4 md:p-8">
      {toast && (
        <div
          className="mb-4 rounded-xl px-4 py-3 text-sm"
          style={{ background: "#dcfce7", color: "#166534" }}
        >
          {toast}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-3xl font-bold">Админ-панель</h1>
        <Link
          href="/admin/new"
          className="text-white rounded-lg px-4 py-2 inline-block"
          style={{ background: "var(--accent)" }}
        >
          + Добавить организацию
        </Link>
      </div>

      {/* Дашборд */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="rounded-xl border p-4" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
          <p className="text-2xl font-bold">{counts.total}</p>
          <p className="text-sm" style={{ color: "var(--muted)" }}>Всего организаций</p>
        </div>
        <div className="rounded-xl border p-4" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
          <p className="text-2xl font-bold" style={{ color: "#166534" }}>{counts.published}</p>
          <p className="text-sm" style={{ color: "var(--muted)" }}>Опубликовано</p>
        </div>
        <div className="rounded-xl border p-4" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
          <p className="text-2xl font-bold" style={{ color: "#374151" }}>{counts.draft}</p>
          <p className="text-sm" style={{ color: "var(--muted)" }}>Черновики</p>
        </div>
        <div className="rounded-xl border p-4" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
          <p className="text-2xl font-bold" style={{ color: "#991b1b" }}>{counts.unpublished}</p>
          <p className="text-sm" style={{ color: "var(--muted)" }}>Снято с публикации</p>
        </div>
      </div>

      {/* Поиск и фильтр по статусу */}
      <div className="flex flex-wrap gap-3 mb-4">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Поиск по названию..."
          className="border rounded-lg px-3 py-2 flex-1 min-w-[220px]"
          style={{ borderColor: "var(--border)" }}
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border rounded-lg px-3 py-2"
          style={{ borderColor: "var(--border)" }}
        >
          <option value="ALL">Все статусы</option>
          <option value="PUBLISHED">Опубликовано</option>
          <option value="DRAFT">Черновик</option>
          <option value="UNPUBLISHED">Снято с публикации</option>
        </select>
      </div>

      <p className="text-sm mb-2" style={{ color: "var(--muted)" }}>Найдено: {filtered.length}</p>

      <ul className="grid gap-3">
        {filtered.map((o) => {
          const meta = statusMeta[o.status] ?? statusMeta.DRAFT;
          return (
            <li
              key={o.id}
              className="border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
              style={{ background: "var(--card)", borderColor: "var(--border)" }}
            >
              <div className="min-w-0">
                <p className="font-semibold break-words">{o.name}</p>
                <p className="text-sm" style={{ color: "var(--muted)" }}>
                  {o.type?.name} · {o.city?.name}
                </p>
                <span
                  className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full"
                  style={{ background: meta.bg, color: meta.color }}
                >
                  {meta.label}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-4 self-start sm:self-center">
                <Link href={"/admin/" + o.id} className="underline" style={{ color: "var(--accent)" }}>
                  Редактировать
                </Link>
                <Link href={"/organizations/" + o.slug} target="_blank" className="underline text-sm" style={{ color: "var(--muted)" }}>
                  Предпросмотр
                </Link>
                <button
                  onClick={async () => {
                    if (!confirm("Удалить организацию «" + o.name + "»?")) return;
                    await fetch("/api/admin/delete?id=" + o.id, { method: "DELETE" });
                    setOrgs(orgs.filter((x) => x.id !== o.id));
                  }}
                  className="underline text-sm"
                  style={{ color: "#dc2626" }}
                >
                  Удалить
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {filtered.length === 0 && (
        <p className="mt-6" style={{ color: "var(--muted)" }}>Ничего не найдено.</p>
      )}
    </main>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<main className="p-8">Загрузка...</main>}>
      <AdminPageInner />
    </Suspense>
  );
}