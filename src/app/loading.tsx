import { Skeleton } from "@/components/ui/skeleton";
import { locale } from "@/lib/i18n";

export default function RootLoading() {
  return (
    <div className="space-y-4">
      <p className="text-zinc-400">{locale.common.loading}</p>
      <Skeleton className="h-10 w-1/3 bg-zinc-800" />
      <Skeleton className="h-64 w-full bg-zinc-800" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <Skeleton key={index} className="h-48 w-full bg-zinc-800" />
        ))}
      </div>
    </div>
  );
}
