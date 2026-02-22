"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { locale } from "@/lib/i18n";

interface SearchBarProps {
  defaultValue?: string;
}

export function SearchBar({ defaultValue }: SearchBarProps) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-500" />
      <Input
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder={locale.common.searchPlaceholder}
        className="border-zinc-800 bg-zinc-900 pl-9"
      />
    </div>
  );
}
