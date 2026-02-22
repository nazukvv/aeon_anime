import Image from "next/image";
import Link from "next/link";
import { AnimeCarousel } from "@/components/anime-carousel";
import { Button } from "@/components/ui/button";
import { getAnimeTitle } from "@/lib/anime-presenter";
import { getRecentlyUpdatedAnime, getSeasonAnime, getTrendingAnime } from "@/lib/anilist";
import { locale } from "@/lib/i18n";

export default async function HomePage() {
  const [popular, season, updated] = await Promise.all([
    getTrendingAnime(1, 12),
    getSeasonAnime(1, 12),
    getRecentlyUpdatedAnime(1, 12),
  ]);

  const hero = popular.Page.media[0];
  const heroTitle = hero ? getAnimeTitle(hero) : "АЕОН аніме";
  const heroBanner = hero?.bannerImage || hero?.coverImage?.extraLarge || "/globe.svg";

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
        <div className="relative h-[300px] w-full md:h-[380px]">
          <Image src={heroBanner} alt={heroTitle} fill priority className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent" />
          <div className="absolute bottom-0 z-10 space-y-4 p-6 md:p-10">
            <p className="text-sm text-violet-300">{locale.home.popularNow}</p>
            <h1 className="max-w-2xl text-3xl font-bold md:text-5xl">{heroTitle}</h1>
            {hero && (
              <Button asChild className="rounded-lg bg-violet-600 hover:bg-violet-500">
                <Link href={`/anime/${hero.id}`}>{locale.common.watch}</Link>
              </Button>
            )}
          </div>
        </div>
      </section>

      <AnimeCarousel title={locale.home.popularNow} items={popular.Page.media} />
      <AnimeCarousel title={locale.home.seasonNew} items={season.Page.media} />
      <AnimeCarousel title={locale.home.recentlyUpdated} items={updated.Page.media} />
    </div>
  );
}
