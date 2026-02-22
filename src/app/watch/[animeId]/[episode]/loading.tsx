import { Skeleton } from "@/components/ui/skeleton";

export default function WatchLoading() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-10 w-2/3 bg-zinc-800" />
      <Skeleton className="h-[420px] w-full bg-zinc-800" />
    </div>
  );
}
