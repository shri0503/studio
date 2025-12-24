"use client";

import ContentCard from "@/components/content/content-card";
import { useWatchlist } from "@/hooks/use-watchlist";
import { contentData } from "@/lib/data";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function WatchlistPage() {
  const { watchlist } = useWatchlist();
  const watchlistItems = contentData.filter((item) =>
    watchlist.includes(item.id)
  );

  return (
    <div className="container py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8">
      <h1 className="mb-8 font-headline text-3xl font-bold md:text-4xl">
        My List
      </h1>
      {watchlistItems.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {watchlistItems.map((content) => (
            <ContentCard key={content.id} content={content} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 rounded-lg bg-muted/20">
          <h2 className="text-2xl font-semibold">Your watchlist is empty</h2>
          <p className="mt-2 text-muted-foreground">
            Add shows and movies to your list to watch them later.
          </p>
          <Button asChild className="mt-6">
            <Link href="/">Browse Content</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
