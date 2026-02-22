import Image from "next/image";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { authOptions } from "@/lib/auth";
import { locale } from "@/lib/i18n";
import { prisma } from "@/lib/prisma";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/auth");
  }

  const [lists, favorites, history] = await Promise.all([
    prisma.userAnimeList.findMany({
      where: { userId: session.user.id },
      include: { anime: true },
      orderBy: { updatedAt: "desc" },
    }),
    prisma.favorite.findMany({
      where: { userId: session.user.id },
      include: { anime: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.watchHistory.findMany({
      where: { userId: session.user.id },
      include: { episode: true },
      orderBy: { watchedAt: "desc" },
      take: 10,
    }),
  ]);

  return (
    <div className="space-y-6">
      <Card className="border-zinc-800 bg-zinc-900">
        <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center">
          <Image
            src={session.user.image || "/globe.svg"}
            alt={session.user.name || locale.common.user}
            width={72}
            height={72}
            className="rounded-full border border-zinc-700"
          />
          <div>
            <h1 className="text-2xl font-bold">{session.user.name || locale.profile.title}</h1>
            <p className="text-sm text-zinc-400">{session.user.email}</p>
          </div>
        </CardContent>
      </Card>

      <Card className="border-zinc-800 bg-zinc-900">
        <CardHeader>
          <CardTitle>{locale.profile.myLists}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {lists.length ? (
            lists.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-lg border border-zinc-800 p-3">
                <span>{item.anime.titleUk}</span>
                <Badge variant="secondary">{item.status}</Badge>
              </div>
            ))
          ) : (
            <p className="text-zinc-400">{locale.profile.listsEmpty}</p>
          )}
        </CardContent>
      </Card>

      <Card className="border-zinc-800 bg-zinc-900">
        <CardHeader>
          <CardTitle>{locale.nav.favorites}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {favorites.length ? (
            favorites.map((favorite) => <p key={favorite.id}>{favorite.anime.titleUk}</p>)
          ) : (
            <p className="text-zinc-400">{locale.profile.favoritesEmpty}</p>
          )}
        </CardContent>
      </Card>

      <Card className="border-zinc-800 bg-zinc-900">
        <CardHeader>
          <CardTitle>{locale.profile.history}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {history.length ? (
            history.map((entry) => (
              <p key={entry.id} className="text-sm">
                {locale.common.episodeNumber} {entry.episode.number} — {locale.common.progress} {entry.progress}%
              </p>
            ))
          ) : (
            <p className="text-zinc-400">{locale.profile.historyEmpty}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
