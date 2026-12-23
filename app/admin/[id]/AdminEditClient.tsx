"use client";
import { useState } from "react";

type City = { id: number; name: string };
type Type = { id: number; name: string };

export default function AdminEditClient({
  id,
  org,
  cities,
  types,
}: {
  id: string;
  org: any;
  cities: City[];
  types: Type[];
}) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/admin/save", { method: "POST", body: fd });
    if (res.ok) {
      window.location.href = "/admin";
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error === "unauthorized" ? "Нужно войти заново" : "Заполните обязательные поля");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3 p-5 rounded-2xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
      <input type="hidden" name="id" value={id === "new" ? "" : id} />
      <label className="text-sm">Название
        <input name="name" defaultValue={org?.name ?? ""} required className="border rounded-lg px-3 py-2 w-full mt-1" style={{ borderColor: "var(--border)" }} />
      </label>
      <label className="text-sm">Описание
        <textarea name="description" defaultValue={org?.description ?? ""} className="border rounded-lg px-3 py-2 w-full mt-1" style={{ borderColor: "var(--border)" }} />
      </label>
      <div className="grid gap-3 md:grid-cols-2">
        <label className="text-sm">Тип
          <select name="typeId" defaultValue={org?.typeId ?? ""} required className="border rounded-lg px-3 py-2 w-full mt-1" style={{ borderColor: "var(--border)" }}>
            <option value="">Выберите тип</option>
            {types.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </label>
        <label className="text-sm">Город
          <select name="cityId" defaultValue={org?.cityId ?? ""} required className="border rounded-lg px-3 py-2 w-full mt-1" style={{ borderColor: "var(--border)" }}>
            <option value="">Выберите город</option>
            {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <label className="text-sm">Телефон
          <input name="phone" defaultValue={org?.phone ?? ""} className="border rounded-lg px-3 py-2 w-full mt-1" style={{ borderColor: "var(--border)" }} />
        </label>
        <label className="text-sm">Статус
          <select name="status" defaultValue={org?.status ?? "DRAFT"} className="border rounded-lg px-3 py-2 w-full mt-1" style={{ borderColor: "var(--border)" }}>
            <option value="DRAFT">Черновик</option>
            <option value="PUBLISHED">Опубликовано</option>
            <option value="UNPUBLISHED">Снято с публикации</option>
          </select>
        </label>
      </div>
      {error && <p className="text-sm" style={{ color: "#dc2626" }}>{error}</p>}
      <div>
        <button type="submit" disabled={saving} className="text-white rounded-lg px-5 py-2" style={{ background: "var(--accent)" }}>
          {saving ? "Сохранение..." : "Сохранить"}
        </button>
      </div>
    </form>
  );
}