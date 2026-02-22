import { AnimeCard } from "@/components/anime-card";
import { FilterPanel } from "@/components/filter-panel";
import { SearchBar } from "@/components/search-bar";
import { getCatalogAnime } from "@/lib/anilist";
import { locale } from "@/lib/i18n";

interface CatalogPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q : undefined;
  const page = Number(typeof params.page === "string" ? params.page : "1");
  const genre = typeof params.genre === "string" ? params.genre : undefined;
  const year = Number(typeof params.year === "string" ? params.year : "");
  const rating = Number(typeof params.rating === "string" ? params.rating : "");
  const status = typeof params.status === "string" && params.status !== "any" ? params.status : undefined;
  const format = typeof params.format === "string" && params.format !== "any" ? params.format : undefined;
  const sort = typeof params.sort === "string" ? [params.sort] : ["POPULARITY_DESC"];
  const pageParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (typeof value === "string" && key !== "page" && value.length > 0) {
      pageParams.set(key, value);
    }
  });
  const buildPageHref = (pageNumber: number) => {
    const copied = new URLSearchParams(pageParams);
    copied.set("page", String(pageNumber));
    return `/catalog?${copied.toString()}`;
  };

  const data = await getCatalogAnime({
    page,
    perPage: 24,
    search: q,
    genre,
    year: Number.isNaN(year) ? undefined : year,
    status,
    format,
    sort,
  });
  const filteredMedia = Number.isNaN(rating)
    ? data.Page.media
    : data.Page.media.filter((item) => (item.averageScore ?? 0) >= rating * 10);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{locale.catalog.title}</h1>
      <form className="space-y-3">
        <SearchBar defaultValue={q} />
        <FilterPanel
          defaultFilters={{
            genre,
            year: typeof params.year === "string" ? params.year : "",
            status,
            format,
            rating: typeof params.rating === "string" ? params.rating : "",
            sort: sort[0],
          }}
        />
      </form>

      {filteredMedia.length ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
          {filteredMedia.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      ) : (
        <p className="text-zinc-400">{locale.common.notFound}</p>
      )}

      <div className="flex items-center gap-2">
        <a
          className="rounded-lg border border-zinc-700 px-3 py-1 text-sm text-zinc-300"
          href={buildPageHref(Math.max(1, page - 1))}
        >
          {locale.common.back}
        </a>
        <span className="text-sm text-zinc-400">
          {data.Page.pageInfo.currentPage} {locale.catalog.pageOf} {data.Page.pageInfo.lastPage}
        </span>
        {data.Page.pageInfo.hasNextPage && (
          <a className="rounded-lg border border-zinc-700 px-3 py-1 text-sm text-zinc-300" href={buildPageHref(page + 1)}>
            {locale.common.next}
          </a>
        )}
      </div>
    </div>
  );
}
