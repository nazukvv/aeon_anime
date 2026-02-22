import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EmbedPlayer } from "@/components/embed-player";
import { EpisodeList } from "@/components/episode-list";
import { Button } from "@/components/ui/button";
import { getAnimeById } from "@/lib/anilist";
import { getAnimeTitle } from "@/lib/anime-presenter";
import { locale } from "@/lib/i18n";

interface WatchPageProps {
  params: Promise<{ animeId: string; episode: string }>;
}

export async function generateMetadata({ params }: WatchPageProps): Promise<Metadata> {
  const { animeId, episode } = await params;
  const animeIdNum = Number(animeId);
  const episodeNum = Number(episode);
  if (Number.isNaN(animeIdNum)) return {};

  try {
    const { Media } = await getAnimeById(animeIdNum);
    const title = getAnimeTitle(Media);
    return {
      title: `${title} — ${locale.common.episode} ${episodeNum} | АЕОН аніме`,
      description: `Дивитися ${title} серія ${episodeNum} українською онлайн на АЕОН аніме`,
    };
  } catch {
    return {};
  }
}

export default async function WatchPage({ params }: WatchPageProps) {
  const { animeId, episode } = await params;
  const animeIdNum = Number(animeId);
  const episodeNum = Number(episode);

  if (Number.isNaN(animeIdNum) || Number.isNaN(episodeNum) || episodeNum < 1) notFound();

  const anime = await getAnimeById(animeIdNum);
  const media = anime.Media;
  const title = getAnimeTitle(media);
  const episodes = media.episodes ?? 12;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href={`/anime/${animeIdNum}`} className="text-sm text-zinc-400 transition hover:text-violet-400">
          ← {title}
        </Link>
      </div>

      <h1 className="text-2xl font-bold">
        {title} — {locale.common.episode.toLowerCase()} {episodeNum}
      </h1>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="space-y-4">
          <EmbedPlayer anilistId={animeIdNum} episode={episodeNum} />

          <div className="flex flex-wrap items-center gap-2">
            {episodeNum > 1 && (
              <Button asChild variant="outline" className="border-zinc-700">
                <Link href={`/watch/${animeIdNum}/${episodeNum - 1}`}>{locale.watch.prevEpisode}</Link>
              </Button>
            )}
            {episodeNum < episodes && (
              <Button asChild className="bg-violet-600 hover:bg-violet-500">
                <Link href={`/watch/${animeIdNum}/${episodeNum + 1}`}>{locale.watch.nextEpisode}</Link>
              </Button>
            )}
          </div>
        </div>

        <aside className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <h2 className="mb-3 text-sm font-semibold text-zinc-100">{locale.watch.allEpisodes}</h2>
          <EpisodeList animeId={animeIdNum} episodes={episodes} currentEpisode={episodeNum} />
        </aside>
      </div>
    </div>
  );
}
