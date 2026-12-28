"use client";
import { useState } from "react";
import { login } from "./actions";

export default function LoginPage() {
  const [show, setShow] = useState(false);

  return (
    <main className="max-w-sm mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Вход в админ-панель</h1>
      <form action={login} className="grid gap-3">
        <input
          name="login"
          placeholder="Логин"
          required
          className="border rounded-lg px-3 py-2"
          style={{ borderColor: "var(--border)" }}
        />
        <div className="relative">
          <input
            name="password"
            type={show ? "text" : "password"}
            placeholder="Пароль"
            required
            className="border rounded-lg px-3 py-2 w-full pr-10"
            style={{ borderColor: "var(--border)" }}
          />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? "Скрыть пароль" : "Показать пароль"}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-sm"
            style={{ color: "var(--muted)" }}
          >
            {show ? "🙈" : "👁️"}
          </button>
        </div>
        <button type="submit" className="text-white rounded-lg px-4 py-2" style={{ background: "var(--accent)" }}>
          Войти
        </button>
      </form>
    </main>
  );
}