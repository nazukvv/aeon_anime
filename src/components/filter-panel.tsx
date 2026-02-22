"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { locale } from "@/lib/i18n";

export interface CatalogFilters {
  genre?: string;
  year?: string;
  status?: string;
  format?: string;
  rating?: string;
  sort?: string;
}

interface FilterPanelProps {
  defaultFilters: CatalogFilters;
}

export function FilterPanel({ defaultFilters }: FilterPanelProps) {
  return (
    <div className="grid gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-4 md:grid-cols-3 lg:grid-cols-6">
      <Input name="genre" placeholder={locale.catalog.genre} defaultValue={defaultFilters.genre} className="bg-zinc-950" />
      <Input name="year" placeholder={locale.catalog.year} defaultValue={defaultFilters.year} className="bg-zinc-950" />

      <select
        name="status"
        defaultValue={defaultFilters.status || "any"}
        className="h-9 rounded-md border border-zinc-800 bg-zinc-950 px-3 text-sm"
      >
        <option value="any">{locale.catalog.anyStatus}</option>
        <option value="RELEASING">{locale.catalog.ongoing}</option>
        <option value="FINISHED">{locale.catalog.finished}</option>
      </select>

      <select
        name="format"
        defaultValue={defaultFilters.format || "any"}
        className="h-9 rounded-md border border-zinc-800 bg-zinc-950 px-3 text-sm"
      >
        <option value="any">{locale.catalog.anyType}</option>
        <option value="TV">TV</option>
        <option value="MOVIE">{locale.catalog.movie}</option>
        <option value="OVA">OVA</option>
      </select>

      <Input
        name="rating"
        placeholder={locale.catalog.minRating}
        defaultValue={defaultFilters.rating}
        className="bg-zinc-950"
      />

      <select
        name="sort"
        defaultValue={defaultFilters.sort || "POPULARITY_DESC"}
        className="h-9 rounded-md border border-zinc-800 bg-zinc-950 px-3 text-sm"
      >
        <option value="POPULARITY_DESC">{locale.catalog.byPopularity}</option>
        <option value="SCORE_DESC">{locale.catalog.byRating}</option>
        <option value="START_DATE_DESC">{locale.catalog.byDate}</option>
        <option value="TITLE_ROMAJI">{locale.catalog.byTitle}</option>
      </select>

      <div className="col-span-full flex gap-2">
        <Button type="submit" className="bg-violet-600 hover:bg-violet-500">
          {locale.catalog.apply}
        </Button>
        <Button type="reset" variant="outline" className="border-zinc-700">
          {locale.catalog.reset}
        </Button>
      </div>
    </div>
  );
}
