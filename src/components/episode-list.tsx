import Link from "next/link";
import { locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface EpisodeListProps {
  animeId: number;
  episodes: number;
  currentEpisode: number;
}

export function EpisodeList({ animeId, episodes, currentEpisode }: EpisodeListProps) {
  return (
    <div className="space-y-2">
      {Array.from({ length: episodes }).map((_, index) => {
        const episode = index + 1;
        const active = currentEpisode === episode;
        return (
          <Link
            key={episode}
            href={`/watch/${animeId}/${episode}`}
            className={cn(
              "block rounded-lg border border-zinc-800 px-3 py-2 text-sm transition",
              active ? "border-violet-500 bg-violet-600/20 text-zinc-100" : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
            )}
          >
            {locale.common.episode} {episode}
          </Link>
        );
      })}
    </div>
  );
}
