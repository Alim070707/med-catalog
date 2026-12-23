"use client";
import { useEffect, useState } from "react";

export default function ThemeLang() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isDark = saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <button
      onClick={toggleTheme}
      className="text-sm px-2.5 py-1.5 rounded-lg border"
      style={{ borderColor: "var(--border)" }}
      aria-label="Переключить тему"
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}