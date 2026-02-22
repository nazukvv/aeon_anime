import { Skeleton } from "@/components/ui/skeleton";

export default function AnimeDetailLoading() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-64 w-full bg-zinc-800" />
      <Skeleton className="h-32 w-full bg-zinc-800" />
      <Skeleton className="h-52 w-full bg-zinc-800" />
    </div>
  );
}
