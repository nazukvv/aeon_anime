"use client";

import { Button } from "@/components/ui/button";

export default function AnimeDetailError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="space-y-3 rounded-xl border border-zinc-800 bg-zinc-900 p-4">
      <p>Не вдалося завантажити сторінку аніме.</p>
      <Button onClick={reset} className="bg-violet-600 hover:bg-violet-500">
        Повторити
      </Button>
    </div>
  );
}
