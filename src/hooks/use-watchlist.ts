"use client";

import { useContext } from "react";
import { WatchlistContext } from "@/components/providers/watchlist-provider";

export const useWatchlist = () => {
  const context = useContext(WatchlistContext);
  if (context === undefined) {
    throw new Error("useWatchlist must be used within a WatchlistProvider");
  }
  return context;
};
