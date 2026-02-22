import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="space-y-4 rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-center">
      <h1 className="text-2xl font-bold">Нічого не знайдено</h1>
      <p className="text-zinc-400">Запитаний контент не існує або був видалений.</p>
      <Button asChild className="bg-violet-600 hover:bg-violet-500">
        <Link href="/">Повернутися на головну</Link>
      </Button>
    </div>
  );
}
