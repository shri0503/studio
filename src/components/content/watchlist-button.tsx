"use client";

import { Check, Plus } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useWatchlist } from "@/hooks/use-watchlist";
import { cn } from "@/lib/utils";

interface WatchlistButtonProps extends ButtonProps {
  contentId: string;
}

export default function WatchlistButton({ contentId, className, ...props }: WatchlistButtonProps) {
  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  const isInWatchlist = watchlist.includes(contentId);

  const handleToggleWatchlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInWatchlist) {
      removeFromWatchlist(contentId);
    } else {
      addToWatchlist(contentId);
    }
  };

  return (
    <Button
      onClick={handleToggleWatchlist}
      variant="outline"
      className={cn("bg-black/50 border-white/50 text-white hover:bg-white/20", className)}
      {...props}
    >
      {isInWatchlist ? (
        <>
          <Check className="mr-2 h-4 w-4" />
          On My List
        </>
      ) : (
        <>
          <Plus className="mr-2 h-4 w-4" />
          Add to List
        </>
      )}
    </Button>
  );
}
