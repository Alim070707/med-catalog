import Link from "next/link";

export default function NotFound() {
  return (
    <main className="max-w-xl mx-auto p-8 text-center">
      <h1 className="text-4xl font-bold mb-4">404</h1>
      <p className="mb-6">Страница не найдена.</p>
      <Link href="/" className="text-blue-600 underline">Перейти в каталог</Link>
    </main>
  );
}
