"use client";
import { useEffect, useState } from "react";

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!localStorage.getItem("cookie_ok")) setShow(true);
  }, []);
  if (!show) return null;
  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md p-4 rounded-xl shadow-lg border z-50"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}>
      <p className="text-sm mb-3">Мы используем файлы cookie, чтобы сайт работал корректно.</p>
      <button onClick={() => { localStorage.setItem("cookie_ok", "1"); setShow(false); }}
        className="text-sm px-4 py-1.5 rounded-lg text-white" style={{ background: "var(--accent)" }}>
        Принять
      </button>
    </div>
  );
}