import { notFound } from "next/navigation";
import { contentData } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import WatchlistButton from "@/components/content/watchlist-button";
import ContentCarousel from "@/components/content/content-carousel";

export default function WatchPage({ params }: { params: { id: string } }) {
  const content = contentData.find((c) => c.id === params.id);

  if (!content) {
    notFound();
  }
  
  const relatedContent = contentData.filter(
    (c) => c.id !== content.id && c.genre.some(g => content.genre.includes(g))
  ).slice(0, 10);

  return (
    <div className="flex flex-col">
      <div className="w-full aspect-video bg-black">
        <video
          className="w-full h-full"
          controls
          autoPlay
          src={content.videoUrl}
          poster={content.heroImageId}
        />
      </div>
      <div className="container py-8 md:py-12 px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-headline text-3xl font-bold md:text-4xl lg:text-5xl">
            {content.title}
          </h1>
          <div className="flex items-center flex-wrap gap-4 mt-4 text-muted-foreground">
            <span>{content.year}</span>
            <span>{content.duration} min</span>
            <div className="flex items-center gap-2">
              {content.genre.map((g) => (
                <Badge key={g} variant="outline">
                  {g}
                </Badge>
              ))}
            </div>
          </div>
          <p className="mt-4 text-lg text-foreground/80">
            {content.description}
          </p>
          <div className="mt-6">
            <WatchlistButton contentId={content.id} size="lg" />
          </div>
        </div>
      </div>
      
      <div className="container py-8 md:py-12 px-4 md:px-6 lg:px-8">
         <ContentCarousel title="More Like This" contents={relatedContent} />
      </div>

    </div>
  );
}
