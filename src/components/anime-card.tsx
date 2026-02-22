import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { genreToUk } from "@/lib/genre-map";
import { locale } from "@/lib/i18n";
import { getAnimeOriginalTitle, getAnimeTitle, getScore } from "@/lib/anime-presenter";
import { AnimeMedia } from "@/types/anime";

interface AnimeCardProps {
  anime: AnimeMedia;
}

export function AnimeCard({ anime }: AnimeCardProps) {
  const title = getAnimeTitle(anime);
  const originalTitle = getAnimeOriginalTitle(anime);
  const cover = anime.coverImage?.extraLarge ?? anime.coverImage?.large ?? "/placeholder-poster.jpg";

  return (
    <Link href={`/anime/${anime.id}`} className="group block">
      <Card className="overflow-hidden rounded-xl border-zinc-800 bg-zinc-900 transition hover:border-violet-600/70 hover:shadow-lg hover:shadow-violet-600/10">
        <div className="relative aspect-[2/3] w-full">
          <Image
            src={cover}
            alt={title}
            fill
            quality={85}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
            className="object-cover transition duration-300 group-hover:scale-105"
            style={{ backgroundColor: anime.coverImage?.color ?? undefined }}
          />
        </div>
        <CardContent className="space-y-2 p-3">
          <h3 className="line-clamp-2 min-h-10 text-sm font-semibold text-zinc-100">{title}</h3>
          {originalTitle && originalTitle !== title && <p className="line-clamp-1 text-xs text-zinc-500">{originalTitle}</p>}
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <div className="flex items-center gap-1">
              <Star className="size-3.5 text-violet-400" />
              <span>{getScore(anime.averageScore)}</span>
            </div>
            <span>{anime.episodes ? `${anime.episodes} ${locale.common.episodes}` : locale.common.tba}</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {anime.genres?.slice(0, 2).map((genre) => (
              <Badge key={genre} variant="secondary" className="bg-zinc-800 text-zinc-300">
                {genreToUk(genre)}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
