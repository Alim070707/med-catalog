import { redirect } from "next/navigation";
import { prisma } from "../../prisma";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

async function login(formData: FormData) {
  "use server";
  const login = formData.get("login")?.toString() ?? "";
  const password = formData.get("password")?.toString() ?? "";

  const user = await prisma.adminUser.findUnique({ where: { login } });
  if (!user) redirect("/admin/login?error=1");

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) redirect("/admin/login?error=1");

  const c = await cookies();
  c.set("admin_session", "ok", {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect("/admin");
}

export default function LoginPage() {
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
        <input
          name="password"
          type="password"
          placeholder="Пароль"
          required
          className="border rounded-lg px-3 py-2"
          style={{ borderColor: "var(--border)" }}
        />
        <button
          type="submit"
          className="text-white rounded-lg px-4 py-2"
          style={{ background: "var(--accent)" }}
        >
          Войти
        </button>
      </form>
    </main>
  );
}