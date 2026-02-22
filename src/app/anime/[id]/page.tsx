import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnimeCarousel } from "@/components/anime-carousel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { genreToUk } from "@/lib/genre-map";
import { formatToUk, getAnimeOriginalTitle, getAnimeTitle, getScore, statusToUk } from "@/lib/anime-presenter";
import { getAnimeById, getCatalogAnime, sanitizeDescription } from "@/lib/anilist";
import { locale } from "@/lib/i18n";

interface AnimeDetailProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: AnimeDetailProps): Promise<Metadata> {
  const id = Number((await params).id);
  if (Number.isNaN(id)) return {};

  try {
    const { Media } = await getAnimeById(id);
    const title = getAnimeTitle(Media);
    const description = sanitizeDescription(Media.description).slice(0, 150);
    return {
      title: `${title} | АЕОН аніме`,
      description,
      openGraph: {
        title,
        description,
        images: Media.bannerImage ? [Media.bannerImage] : [],
      },
    };
  } catch {
    return {};
  }
}

export default async function AnimeDetailPage({ params }: AnimeDetailProps) {
  const id = Number((await params).id);
  if (Number.isNaN(id)) notFound();

  const [{ Media }, similar] = await Promise.all([
    getAnimeById(id),
    getCatalogAnime({ perPage: 10, sort: ["POPULARITY_DESC"] }),
  ]);

  const title = getAnimeTitle(Media);
  const original = getAnimeOriginalTitle(Media);
  const description = sanitizeDescription(Media.description);
  const poster = Media.coverImage?.extraLarge || Media.coverImage?.large || "/placeholder-poster.jpg";
  const banner = Media.bannerImage || poster;
  const episodes = Media.episodes || 12;

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-2xl border border-zinc-800">
        <div className="relative h-[240px] md:h-[320px]">
          <Image src={banner} alt={title} fill className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent" />
          <div className="absolute bottom-0 z-10 flex w-full flex-col gap-4 p-5 md:flex-row md:items-end">
            <Image src={poster} alt={title} width={180} height={270} className="rounded-xl border border-zinc-700" />
            <div className="space-y-3">
              <h1 className="text-2xl font-bold md:text-4xl">{title}</h1>
              {original && original !== title && <p className="text-zinc-300">{original}</p>}
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-violet-600">{getScore(Media.averageScore)}</Badge>
                <Badge variant="secondary">{statusToUk(Media.status)}</Badge>
                <Badge variant="secondary">{formatToUk(Media.format)}</Badge>
                <Badge variant="secondary">{Media.seasonYear ?? "N/A"}</Badge>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild className="bg-violet-600 hover:bg-violet-500">
                  <Link href={`/watch/${Media.id}/1`}>{locale.common.watch}</Link>
                </Button>
                <Button variant="outline" className="border-zinc-700">
                  {locale.anime.addFavorite}
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="secondary">
                  {locale.anime.watching}
                </Button>
                <Button size="sm" variant="secondary">
                  {locale.anime.planned}
                </Button>
                <Button size="sm" variant="secondary">
                  {locale.anime.watched}
                </Button>
                <Button size="sm" variant="secondary">
                  {locale.anime.dropped}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-3 rounded-xl border border-zinc-800 bg-zinc-900 p-4">
        <h2 className="text-lg font-semibold">{locale.common.description}</h2>
        <p className="whitespace-pre-line text-sm leading-6 text-zinc-300">{description}</p>
      </section>

      <section className="grid gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-4 md:grid-cols-2">
        <p>
          <span className="text-zinc-400">{locale.common.genres}: </span>
          {Media.genres?.map((genre) => genreToUk(genre)).join(", ") || "N/A"}
        </p>
        <p>
          <span className="text-zinc-400">{locale.common.year}: </span>
          {Media.seasonYear ?? "N/A"}
        </p>
        <p>
          <span className="text-zinc-400">{locale.common.studio}: </span>
          {Media.studios?.nodes[0]?.name ?? "N/A"}
        </p>
        <p>
          <span className="text-zinc-400">{locale.common.status}: </span>
          {statusToUk(Media.status)}
        </p>
      </section>

      <section className="space-y-3 rounded-xl border border-zinc-800 bg-zinc-900 p-4">
        <h2 className="text-lg font-semibold">{locale.common.episodes}</h2>
        <div className="grid grid-cols-3 gap-2 md:grid-cols-6">
          {Array.from({ length: episodes }).map((_, index) => {
            const ep = index + 1;
            return (
              <Link
                key={ep}
                href={`/watch/${Media.id}/${ep}`}
                className="rounded-lg border border-zinc-700 px-3 py-2 text-center text-sm text-zinc-200 hover:bg-zinc-800"
              >
                {ep}
              </Link>
            );
          })}
        </div>
      </section>

      <AnimeCarousel title={locale.anime.similar} items={similar.Page.media} />
    </div>
  );
}
