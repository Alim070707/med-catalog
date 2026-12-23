import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "../../prisma";

export default async function OrgPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ back?: string }>;
}) {
  const { slug } = await params;
  const { back } = await searchParams;

  const org = await prisma.organization.findUnique({
    where: { slug },
    include: {
      city: true,
      type: true,
      branches: {
        orderBy: { isMain: "desc" },
        include: {
          services: { include: { service: true } },
          specializations: { include: { specialization: true } },
        },
      },
      specializations: { include: { specialization: true } },
      services: { include: { service: true } },
    },
  });

  if (!org || org.status !== "PUBLISHED") notFound();

  const mapUrl = (address: string) =>
    "https://yandex.ru/maps/?text=" + encodeURIComponent(address + ", КБР");

  return (
    <main className="w-full max-w-[1920px] mx-auto px-6 md:px-12 py-8">
      <Link href={back || "/"} className="text-sm" style={{ color: "var(--accent)" }}>← Вернуться в каталог</Link>

      <div className="grid lg:grid-cols-3 gap-8 mt-6">
        <div className="lg:col-span-2">
          <header className="mb-6">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>{org.type.name}</span>
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>{org.city.name}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{org.name}</h1>
            {org.description && <p className="mt-3 text-base" style={{ color: "var(--muted)" }}>{org.description}</p>}
          </header>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-3">Адреса и филиалы</h2>
            <div className="grid gap-4">
              {org.branches.map((b) => (
                <div key={b.id} className="p-5 rounded-2xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
                  <div className="flex items-center gap-2 mb-2">
                    <p className="font-medium">📍 {b.address}</p>
                    {b.isMain && <span className="text-xs px-2 py-0.5 rounded-full text-white" style={{ background: "var(--accent)" }}>Основной</span>}
                  </div>
                  {b.phone && <p className="text-sm mb-1">📞 <a href={"tel:" + b.phone} className="underline" style={{ color: "var(--accent)" }}>{b.phone}</a></p>}
                  {b.schedule && <p className="text-sm mb-2" style={{ color: "var(--muted)" }}>🕒 {b.schedule}</p>}
                  <div className="flex flex-wrap gap-2 mt-3">
                    <a href={mapUrl(b.address)} target="_blank" rel="noopener noreferrer"
                      className="text-sm px-3 py-1.5 rounded-lg border" style={{ borderColor: "var(--border)" }}>
                      Открыть на карте
                    </a>
                    {b.phone && (
                      <a href={"tel:" + b.phone} className="text-sm px-3 py-1.5 rounded-lg text-white" style={{ background: "var(--accent)" }}>
                        Позвонить
                      </a>
                    )}
                  </div>
                  {b.services.length > 0 && (
                    <div className="mt-3 text-sm">
                      <span style={{ color: "var(--muted)" }}>Услуги филиала:</span> {b.services.map((s) => s.service.name).join(", ")}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="grid gap-4 content-start">
          {(org.phone || org.email || org.website) && (
            <section className="p-5 rounded-2xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
              <h2 className="font-semibold mb-3">Контакты</h2>
              <div className="grid gap-2 text-sm">
                {org.phone && <p>📞 <a href={"tel:" + org.phone} className="underline" style={{ color: "var(--accent)" }}>{org.phone}</a></p>}
                {org.email && <p>✉️ <a href={"mailto:" + org.email} className="underline" style={{ color: "var(--accent)" }}>{org.email}</a></p>}
                {org.website && <p>🌐 <a href={org.website} target="_blank" rel="noopener noreferrer" className="underline" style={{ color: "var(--accent)" }}>{org.website}</a></p>}
              </div>
            </section>
          )}

          {(org.specializations.length > 0 || org.services.length > 0) && (
            <section className="p-5 rounded-2xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
              <h2 className="font-semibold mb-3">Направления и услуги</h2>
              {org.specializations.length > 0 && (
                <p className="text-sm mb-2"><span style={{ color: "var(--muted)" }}>Специализации:</span> {org.specializations.map((s) => s.specialization.name).join(", ")}</p>
              )}
              {org.services.length > 0 && (
                <p className="text-sm"><span style={{ color: "var(--muted)" }}>Услуги:</span> {org.services.map((s) => s.service.name).join(", ")}</p>
              )}
            </section>
          )}

          {(org.sourceInfo || org.lastCheckedAt) && (
            <section className="p-5 rounded-2xl border text-xs" style={{ background: "var(--card)", borderColor: "var(--border)", color: "var(--muted)" }}>
              {org.sourceInfo && <p>Источник: {org.sourceInfo}</p>}
              {org.lastCheckedAt && <p>Проверено: {new Date(org.lastCheckedAt).toLocaleDateString("ru-RU")}</p>}
            </section>
          )}
        </aside>
      </div>
    </main>
  );
}