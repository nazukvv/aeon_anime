import { Skeleton } from "@/components/ui/skeleton";

export default function CatalogLoading() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-10 w-1/2 bg-zinc-800" />
      <Skeleton className="h-28 w-full bg-zinc-800" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
        {Array.from({ length: 12 }).map((_, index) => (
          <Skeleton key={index} className="h-60 bg-zinc-800" />
        ))}
      </div>
    </div>
  );
}
