import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { authOptions } from "@/lib/auth";
import { locale } from "@/lib/i18n";
import { prisma } from "@/lib/prisma";

export default async function FavoritesPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    redirect("/auth");
  }

  const favorites = await prisma.favorite.findMany({
    where: { userId: session.user.id },
    include: { anime: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <Card className="border-zinc-800 bg-zinc-900">
      <CardHeader>
        <CardTitle>{locale.favorites.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {favorites.length ? (
          favorites.map((favorite) => (
            <div key={favorite.id} className="flex items-center justify-between rounded-lg border border-zinc-800 p-3">
              <span>{favorite.anime.titleUk}</span>
              <Button asChild variant="outline" className="border-zinc-700">
                <Link href={`/anime/${favorite.anime.anilistId}`}>{locale.common.open}</Link>
              </Button>
            </div>
          ))
        ) : (
          <p className="text-zinc-400">{locale.favorites.empty}</p>
        )}
      </CardContent>
    </Card>
  );
}
