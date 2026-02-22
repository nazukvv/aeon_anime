"use client";

import { Button } from "@/components/ui/button";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="space-y-4 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
      <h2 className="text-xl font-semibold">Упс, щось пішло не так.</h2>
      <p className="text-zinc-400">Спробуйте перезавантажити сторінку або повторити дію.</p>
      <Button onClick={reset} className="bg-violet-600 hover:bg-violet-500">
        Повторити
      </Button>
    </div>
  );
}
