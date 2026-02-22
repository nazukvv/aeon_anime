import { AnimeMedia } from "@/types/anime";
import { AnimeCard } from "@/components/anime-card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

interface AnimeCarouselProps {
  title: string;
  items: AnimeMedia[];
}

export function AnimeCarousel({ title, items }: AnimeCarouselProps) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-zinc-100">{title}</h2>
      <Carousel opts={{ align: "start" }} className="w-full">
        <CarouselContent>
          {items.map((item) => (
            <CarouselItem key={item.id} className="basis-1/2 md:basis-1/4 lg:basis-1/5">
              <AnimeCard anime={item} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="-left-4 hidden border-zinc-700 bg-zinc-900 text-zinc-200 lg:flex" />
        <CarouselNext className="-right-4 hidden border-zinc-700 bg-zinc-900 text-zinc-200 lg:flex" />
      </Carousel>
    </section>
  );
}
