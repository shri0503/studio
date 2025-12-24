"use client";

import { useEffect, useState } from "react";
import { getPersonalizedRecommendations, type PersonalizedRecommendationsOutput } from "@/ai/flows/personalized-recommendations";
import { viewingHistory } from "@/lib/data";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";

export default function RecommendationsCarousel() {
  const [recommendations, setRecommendations] = useState<PersonalizedRecommendationsOutput | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecommendations() {
      try {
        setLoading(true);
        const result = await getPersonalizedRecommendations({
          viewingHistory: viewingHistory,
          numberOfRecommendations: 10,
        });
        setRecommendations(result);
      } catch (error) {
        console.error("Failed to fetch recommendations:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchRecommendations();
  }, []);

  if (loading) {
    return (
      <section>
        <h2 className="mb-4 font-headline text-2xl font-bold">For You</h2>
        <div className="flex space-x-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-1/5 space-y-2">
              <Skeleton className="aspect-[2/3] w-full rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!recommendations || recommendations.recommendations.length === 0) {
    return null;
  }

  return (
    <section>
      <h2 className="mb-4 font-headline text-2xl font-bold">For You</h2>
      <Carousel opts={{ align: "start", loop: true }} className="w-full">
        <CarouselContent className="-ml-2 md:-ml-4">
          {recommendations.recommendations.map((rec, index) => (
            <CarouselItem key={index} className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6 pl-2 md:pl-4 group">
              <Card className="overflow-hidden border-0 bg-transparent">
                <CardContent className="relative p-0 aspect-[2/3]">
                  <Image
                    src={`https://picsum.photos/seed/rec${index}/500/750`}
                    alt={`Poster for ${rec.title}`}
                    width={500}
                    height={750}
                    className="h-full w-full object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint="movie poster"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 rounded-lg">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="font-bold text-white text-sm line-clamp-2">{rec.title}</h3>
                      <p className="text-xs text-neutral-300 my-1 line-clamp-3">
                        <span className="font-semibold text-primary">Why you'll like it:</span> {rec.reason}
                      </p>
                      <p className="text-xs text-neutral-400">{rec.genre}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="ml-14 hidden md:flex" />
        <CarouselNext className="mr-14 hidden md:flex" />
      </Carousel>
    </section>
  );
}
