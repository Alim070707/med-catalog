import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import ThemeLang from "./ThemeLang";
import CookieBanner from "./CookieBanner";
import ResetOnReload from "./ResetOnReload";

export const metadata: Metadata = {
  title: "Каталог медицинских организаций КБР",
  description: "Поиск медицинских организаций Кабардино-Балкарской Республики",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <header className="border-b sticky top-0 z-40 backdrop-blur" style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--card) 85%, transparent)" }}>
          <div className="w-full max-w-[1920px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
            <Link href="/logout" className="font-bold text-xl md:text-2xl tracking-tight flex items-center gap-2">
              <span className="inline-flex w-8 h-8 items-center justify-center rounded-lg text-white text-sm font-bold" style={{ background: "var(--accent)" }}>М</span>
              МедКаталог <span style={{ color: "var(--accent)" }}>КБР</span>
            </Link>
            <div className="flex items-center gap-3">
              <ThemeLang />
              <Link href="/admin" className="text-sm px-4 py-2 rounded-lg border font-medium" style={{ borderColor: "var(--border)" }}>
                Админка
              </Link>
            </div>
          </div>
        </header>
        <div className="flex-1">{children}</div>
        <footer className="border-t py-8 text-center text-sm" style={{ borderColor: "var(--border)", color: "var(--muted)" }}>
          Каталог медицинских организаций Кабардино-Балкарской Республики
        </footer>
        <CookieBanner />
        <ResetOnReload />
      </body>
    </html>
  );
}