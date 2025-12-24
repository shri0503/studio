import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import ContentCard from "@/components/content/content-card";
import type { Content } from "@/lib/types";

interface ContentCarouselProps {
  title: string;
  contents: Content[];
}

export default function ContentCarousel({ title, contents }: ContentCarouselProps) {
  if (!contents || contents.length === 0) {
    return null;
  }

  return (
    <section>
      <h2 className="mb-4 font-headline text-2xl font-bold">{title}</h2>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {contents.map((content) => (
            <CarouselItem key={content.id} className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6 pl-2 md:pl-4">
              <ContentCard content={content} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="ml-14 hidden md:flex" />
        <CarouselNext className="mr-14 hidden md:flex" />
      </Carousel>
    </section>
  );
}
