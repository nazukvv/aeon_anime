import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-12 border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-zinc-400 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} АЕОН аніме. Усі права захищені.</p>
        <div className="flex items-center gap-4">
          <Link href="/catalog">Каталог</Link>
          <Link href="/profile">Профіль</Link>
          <a href="https://anilist.co" target="_blank" rel="noreferrer">
            Дані: AniList
          </a>
        </div>
      </div>
    </footer>
  );
}
