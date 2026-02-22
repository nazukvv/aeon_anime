"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: locale.nav.home },
  { href: "/catalog", label: locale.nav.catalog },
  { href: "/favorites", label: locale.nav.favorites },
  { href: "/profile", label: locale.nav.profile }
];

export function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [query, setQuery] = useState("");
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const isActiveLink = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const linkClassName = (href: string) =>
    cn(
      "transition-all duration-200",
      isActiveLink(href) ? "text-violet-400 font-medium" : "text-zinc-300 hover:text-violet-400 transition-colors"
    );

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-3 px-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label={locale.nav.menu}>
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="border-zinc-800 bg-zinc-950 p-0">
            <div className="space-y-4 p-4">
              <SheetTitle className="sr-only">{locale.nav.menu}</SheetTitle>
              <SheetClose asChild>
                <Link href="/" className="inline-flex items-center">
                  <span className="bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-xl font-bold text-transparent">
                    {locale.brandMain}
                  </span>
                  <span className="ml-1 text-sm font-normal text-zinc-400">{locale.brandSub}</span>
                </Link>
              </SheetClose>

              <form action="/catalog" className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-400" />
                <Input
                  name="q"
                  defaultValue={query}
                  placeholder={locale.common.searchPlaceholder}
                  className="border-zinc-700 bg-zinc-900 pl-9 text-zinc-100 placeholder:text-zinc-500 focus:ring-2 focus:ring-violet-500/50"
                />
              </form>

              <nav className="grid gap-2 text-sm">
                {NAV_ITEMS.map((item) => (
                  <SheetClose key={item.href} asChild>
                    <Link href={item.href} className={linkClassName(item.href)}>
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>

              {session?.user ? (
                <div className="space-y-2">
                  <SheetClose asChild>
                    <Link href="/profile" className="inline-flex items-center gap-2">
                      <Avatar className="size-8">
                        <AvatarImage src={session.user.image ?? ""} alt={session.user.name ?? locale.common.user} />
                        <AvatarFallback>{session.user.name?.slice(0, 1) ?? locale.brandMain.slice(0, 1)}</AvatarFallback>
                      </Avatar>
                      <span className="text-zinc-300">{session.user.name ?? locale.common.user}</span>
                    </Link>
                  </SheetClose>
                  <Button variant="outline" className="w-full border-zinc-700" onClick={() => signOut()}>
                    {locale.nav.logout}
                  </Button>
                </div>
              ) : (
                <SheetClose asChild>
                  <Button asChild className="w-full bg-violet-600 hover:bg-violet-500">
                    <Link href="/auth">{locale.nav.login}</Link>
                  </Button>
                </SheetClose>
              )}
            </div>
          </SheetContent>
        </Sheet>

        <Link href="/" className="inline-flex items-center">
          <span className="bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-xl font-bold text-transparent">
            {locale.brandMain}
          </span>
          <span className="ml-1 text-sm font-normal text-zinc-400">{locale.brandSub}</span>
        </Link>

        <nav className="hidden items-center gap-4 text-sm md:flex">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className={linkClassName(item.href)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <form action="/catalog" className="ml-auto hidden w-full max-w-xs items-center md:flex">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-400" />
            <Input
              name="q"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={locale.common.searchPlaceholder}
              className="border-zinc-700 bg-zinc-900 pl-9 text-zinc-100 placeholder:text-zinc-500 focus:ring-2 focus:ring-violet-500/50"
            />
          </div>
        </form>

        <Button
          variant="ghost"
          size="icon"
          className="ml-auto md:hidden"
          aria-label={locale.common.searchPlaceholder}
          onClick={() => setIsMobileSearchOpen((prev) => !prev)}
        >
          <Search className="size-5" />
        </Button>

        <ThemeToggle />

        {session?.user ? (
          <div className="flex items-center gap-2">
            <Link href="/profile">
              <Avatar className="size-8">
                <AvatarImage src={session.user.image ?? ""} alt={session.user.name ?? locale.common.user} />
                <AvatarFallback>{session.user.name?.slice(0, 1) ?? locale.brandMain.slice(0, 1)}</AvatarFallback>
              </Avatar>
            </Link>
            <Button variant="outline" className="hidden border-zinc-700 md:inline-flex" onClick={() => signOut()}>
              {locale.nav.logout}
            </Button>
          </div>
        ) : (
          <Button asChild className="bg-violet-600 hover:bg-violet-500">
            <Link href="/auth">{locale.nav.login}</Link>
          </Button>
        )}
      </div>
      {isMobileSearchOpen && (
        <div className="border-t border-zinc-800 px-4 pb-3 md:hidden">
          <form action="/catalog" className="relative pt-3">
            <Search className="pointer-events-none absolute top-[26px] left-3 size-4 -translate-y-1/2 text-zinc-400" />
            <Input
              name="q"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={locale.common.searchPlaceholder}
              className="border-zinc-700 bg-zinc-900 pl-9 text-zinc-100 placeholder:text-zinc-500 focus:ring-2 focus:ring-violet-500/50"
            />
          </form>
        </div>
      )}
    </header>
  );
}
