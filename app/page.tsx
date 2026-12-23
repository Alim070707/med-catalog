import Link from "next/link";
import { prisma } from "./prisma";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; city?: string; type?: string; spec?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const q = sp.q?.trim() ?? "";
  const citySlug = sp.city ?? "";
  const typeSlug = sp.type ?? "";
  const specSlug = sp.spec ?? "";
  const page = Math.max(1, Number(sp.page) || 1);
  const perPage = 12;

  const [cities, types, specs, totalOrgs, totalCities, totalSpecs] = await Promise.all([
    prisma.city.findMany({ orderBy: { name: "asc" } }),
    prisma.orgType.findMany({ orderBy: { name: "asc" } }),
    prisma.specialization.findMany({ orderBy: { name: "asc" } }),
    prisma.organization.count({ where: { status: "PUBLISHED" } }),
    prisma.city.count(),
    prisma.specialization.count(),
  ]);

  const where: any = { status: "PUBLISHED" };
  if (q) where.name = { contains: q, mode: "insensitive" };
  if (citySlug) where.city = { slug: citySlug };
  if (typeSlug) where.type = { slug: typeSlug };
  if (specSlug) where.specializations = { some: { specialization: { slug: specSlug } } };

  const total = await prisma.organization.count({ where });
  const orgs = await prisma.organization.findMany({
    where,
    include: {
      city: true,
      type: true,
      branches: { orderBy: { isMain: "desc" } },
      specializations: { include: { specialization: true } },
    },
    orderBy: { name: "asc" },
    skip: (page - 1) * perPage,
    take: perPage,
  });

  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const qs = (extra: Record<string, string | number>) => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (citySlug) p.set("city", citySlug);
    if (typeSlug) p.set("type", typeSlug);
    if (specSlug) p.set("spec", specSlug);
    for (const [k, v] of Object.entries(extra)) p.set(k, String(v));
    return "/?" + p.toString();
  };

  return (
    <main>
      {/* HERO */}
      <section className="w-full max-w-[1920px] mx-auto px-6 md:px-12 pt-8 pb-10">
        <div
          className="rounded-3xl border p-8 md:p-12"
          style={{
            background: "linear-gradient(135deg, var(--card) 0%, var(--bg) 100%)",
            borderColor: "var(--border)",
          }}
        >
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span
                className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4"
                style={{ background: "var(--bg)", color: "var(--accent)", border: "1px solid var(--border)" }}
              >
                Медицинские организации Кабардино-Балкарии
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 leading-tight">
                Найдите нужную клинику{" "}
                <span style={{ color: "var(--accent)" }}>быстро и удобно</span>
              </h1>

              <p className="text-base md:text-lg mb-8 max-w-2xl" style={{ color: "var(--muted)" }}>
                Больницы, поликлиники, стоматологии и лаборатории в 8 городах республики. Поиск по названию, городу и специализации.
              </p>

              <form
                method="get"
                className="p-2.5 rounded-2xl border flex flex-col sm:flex-row gap-2 shadow-sm"
                style={{ background: "var(--card)", borderColor: "var(--border)" }}
              >
                <input
                  name="q"
                  defaultValue={q}
                  placeholder="Введите название клиники, больницы..."
                  className="flex-1 rounded-xl px-4 py-3 outline-none"
                  style={{ background: "var(--bg)", color: "var(--fg)", border: "1px solid var(--border)" }}
                />
                <button
                  type="submit"
                  className="text-white rounded-xl px-8 py-3 font-medium"
                  style={{ background: "var(--accent)" }}
                >
                  Найти
                </button>
              </form>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3">
              <div className="p-4 rounded-2xl border text-center lg:text-left" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
                <p className="text-3xl font-bold" style={{ color: "var(--accent)" }}>{totalOrgs}</p>
                <p className="text-xs" style={{ color: "var(--muted)" }}>организаций</p>
              </div>
              <div className="p-4 rounded-2xl border text-center lg:text-left" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
                <p className="text-3xl font-bold" style={{ color: "var(--accent)" }}>{totalCities}</p>
                <p className="text-xs" style={{ color: "var(--muted)" }}>городов</p>
              </div>
              <div className="p-4 rounded-2xl border text-center lg:text-left" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
                <p className="text-3xl font-bold" style={{ color: "var(--accent)" }}>{totalSpecs}</p>
                <p className="text-xs" style={{ color: "var(--muted)" }}>специализаций</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="w-full max-w-[1920px] mx-auto px-6 md:px-12 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* FILTERS */}
          <aside className="lg:w-72 shrink-0">
            <form method="get" className="p-5 rounded-2xl border grid gap-4 sticky top-20"
              style={{ background: "var(--card)", borderColor: "var(--border)" }}>
              <p className="font-semibold">Фильтры</p>
              <input type="hidden" name="q" value={q} />
              <label className="text-sm">Город
                <select name="city" defaultValue={citySlug} className="border rounded-lg px-3 py-2 w-full mt-1" style={{ borderColor: "var(--border)" }}>
                  <option value="">Все города</option>
                  {cities.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
                </select>
              </label>
              <label className="text-sm">Тип
                <select name="type" defaultValue={typeSlug} className="border rounded-lg px-3 py-2 w-full mt-1" style={{ borderColor: "var(--border)" }}>
                  <option value="">Все типы</option>
                  {types.map((t) => <option key={t.id} value={t.slug}>{t.name}</option>)}
                </select>
              </label>
              <label className="text-sm">Специализация
                <select name="spec" defaultValue={specSlug} className="border rounded-lg px-3 py-2 w-full mt-1" style={{ borderColor: "var(--border)" }}>
                  <option value="">Все специализации</option>
                  {specs.map((s) => <option key={s.id} value={s.slug}>{s.name}</option>)}
                </select>
              </label>
              <button type="submit" className="text-white rounded-lg px-4 py-2 font-medium" style={{ background: "var(--accent)" }}>
                Применить
              </button>
              <Link href="/" className="text-sm text-center underline" style={{ color: "var(--muted)" }}>Сбросить</Link>
            </form>

            <div className="mt-4 p-5 rounded-2xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
              <p className="font-semibold mb-3 text-sm">Города КБР</p>
              <div className="flex flex-wrap gap-2">
                {cities.map((c) => (
                  <Link key={c.id} href={"/?city=" + c.slug}
                    className="text-xs px-3 py-1.5 rounded-full border hover:opacity-80"
                    style={{ borderColor: "var(--border)", background: c.slug === citySlug ? "var(--accent)" : "var(--bg)", color: c.slug === citySlug ? "#fff" : "var(--fg)" }}>
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </aside>

          {/* LIST */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                Найдено: <span className="font-semibold" style={{ color: "var(--fg)" }}>{total}</span>
              </p>
            </div>

            {orgs.length === 0 ? (
              <div className="p-8 rounded-2xl border text-center" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
                <p className="mb-2 font-medium">Ничего не найдено</p>
                <p className="text-sm mb-4" style={{ color: "var(--muted)" }}>Попробуйте изменить запрос или сбросить фильтры.</p>
                <Link href="/" className="underline" style={{ color: "var(--accent)" }}>Сбросить фильтры</Link>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {orgs.map((o) => (
                  <article key={o.id} className="p-5 rounded-2xl border flex flex-col transition-shadow hover:shadow-lg"
                    style={{ background: "var(--card)", borderColor: "var(--border)" }}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "var(--bg)", color: "var(--muted)" }}>
                        {o.type.name}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "var(--bg)", color: "var(--muted)" }}>
                        {o.city.name}
                      </span>
                    </div>
                    <h2 className="text-lg font-semibold mb-1">
                      <Link href={"/organizations/" + o.slug + "?back=" + encodeURIComponent(qs({ page }))} className="hover:underline">
                        {o.name}
                      </Link>
                    </h2>
                    {o.branches[0] && (
                      <p className="text-sm mb-2" style={{ color: "var(--muted)" }}>📍 {o.branches[0].address}</p>
                    )}
                    {o.specializations.length > 0 && (
                      <p className="text-xs mb-3" style={{ color: "var(--muted)" }}>
                        {o.specializations.map((s) => s.specialization.name).join(" · ")}
                      </p>
                    )}
                    <div className="mt-auto pt-3">
                      <Link href={"/organizations/" + o.slug + "?back=" + encodeURIComponent(qs({ page }))}
                        className="text-sm font-medium" style={{ color: "var(--accent)" }}>
                        Подробнее →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <nav className="flex gap-2 mt-8 justify-center items-center">
                {page > 1 && <Link href={qs({ page: page - 1 })} className="border rounded-lg px-3 py-1.5" style={{ borderColor: "var(--border)" }}>← Назад</Link>}
                <span className="px-3 py-1.5 text-sm" style={{ color: "var(--muted)" }}>{page} / {totalPages}</span>
                {page < totalPages && <Link href={qs({ page: page + 1 })} className="border rounded-lg px-3 py-1.5" style={{ borderColor: "var(--border)" }}>Вперёд →</Link>}
              </nav>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}