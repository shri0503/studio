import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";

import type { Content } from "@/lib/types";
import { imageMap } from "@/lib/data";
import { Button } from "@/components/ui/button";
import WatchlistButton from "@/components/content/watchlist-button";
import { Badge } from "@/components/ui/badge";

interface HeroSectionProps {
  content: Content;
}

export default function HeroSection({ content }: HeroSectionProps) {
  const heroImage = content.heroImageId ? imageMap.get(content.heroImageId) : imageMap.get(content.posterImageId);

  if (!heroImage) return null;

  return (
    <section className="relative h-[60vh] min-h-[500px] w-full md:h-[80vh] lg:h-screen">
      <div className="absolute inset-0">
        <Image
          src={heroImage.imageUrl}
          alt={`Promotional image for ${content.title}`}
          fill
          priority
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent" />
      </div>

      <div className="relative z-10 flex h-full items-end justify-start p-4 md:p-8 lg:p-12">
        <div className="max-w-xl space-y-4 text-white">
          <h1 className="font-headline text-4xl font-bold md:text-5xl lg:text-6xl text-shadow-lg">
            {content.title}
          </h1>
          <div className="flex items-center gap-4">
            {content.genre.map((g) => <Badge key={g} variant="secondary">{g}</Badge>)}
            <span className="text-sm">{content.year}</span>
            <span className="text-sm">{content.duration} min</span>
          </div>
          <p className="text-sm md:text-base lg:text-lg text-primary-foreground/80 line-clamp-3">
            {content.description}
          </p>
          <div className="flex items-center gap-4 pt-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href={`/watch/${content.id}`}>
                <Play className="mr-2 h-5 w-5 fill-current" />
                Play
              </Link>
            </Button>
            <WatchlistButton contentId={content.id} size="lg" variant="secondary" />
          </div>
        </div>
      </div>
    </section>
  );
}
