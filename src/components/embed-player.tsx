"use client";

import { useState } from "react";
import { locale } from "@/lib/i18n";

interface EmbedPlayerProps {
  anilistId: number;
  episode: number;
}

type AudioTrack = "sub" | "dub";
type PlayerSource = "anime" | "animepahe";

const SOURCES: { key: PlayerSource; label: string }[] = [
  { key: "anime", label: locale.watch.server1 },
  { key: "animepahe", label: locale.watch.server2 },
];

function buildEmbedUrl(source: PlayerSource, anilistId: number, episode: number, audio: AudioTrack): string {
  return `https://vidnest.fun/${source}/${anilistId}/${episode}/${audio}`;
}

export function EmbedPlayer({ anilistId, episode }: EmbedPlayerProps) {
  const [source, setSource] = useState<PlayerSource>("anime");
  const [audio, setAudio] = useState<AudioTrack>("sub");
  const src = buildEmbedUrl(source, anilistId, episode, audio);

  return (
    <div className="space-y-3">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-zinc-800 bg-black">
        <iframe
          key={src}
          src={src}
          className="absolute inset-0 h-full w-full"
          allowFullScreen
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          referrerPolicy="no-referrer"
          title={`${locale.common.episode} ${episode}`}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 p-1">
          {SOURCES.map((s) => (
            <button
              key={s.key}
              onClick={() => setSource(s.key)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                source === s.key ? "bg-violet-600 text-white" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 p-1">
          <button
            onClick={() => setAudio("sub")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
              audio === "sub" ? "bg-violet-600 text-white" : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {locale.watch.sub}
          </button>
          <button
            onClick={() => setAudio("dub")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
              audio === "dub" ? "bg-violet-600 text-white" : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {locale.watch.dub}
          </button>
        </div>
      </div>
    </div>
  );
}
