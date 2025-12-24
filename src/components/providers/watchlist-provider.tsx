"use client";

import React, { createContext, useState, useEffect, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";

interface WatchlistContextType {
  watchlist: string[];
  addToWatchlist: (id: string) => void;
  removeFromWatchlist: (id: string) => void;
  isInWatchlist: (id: string) => boolean;
}

export const WatchlistContext = createContext<WatchlistContextType | undefined>(
  undefined
);

const LOCAL_STORAGE_KEY = "streamverse-watchlist";

export function WatchlistProvider({ children }: { children: React.ReactNode }) {
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedWatchlist = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedWatchlist) {
        setWatchlist(JSON.parse(storedWatchlist));
      }
    } catch (error) {
      console.error("Failed to parse watchlist from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(watchlist));
    } catch (error) {
      console.error("Failed to save watchlist to localStorage", error);
    }
  }, [watchlist]);

  const addToWatchlist = useCallback((id: string) => {
    setWatchlist((prev) => {
      if (prev.includes(id)) return prev;
      toast({ title: "Added to Watchlist" });
      return [...prev, id];
    });
  }, [toast]);

  const removeFromWatchlist = useCallback((id: string) => {
    setWatchlist((prev) => {
      if (!prev.includes(id)) return prev;
       toast({ title: "Removed from Watchlist" });
      return prev.filter((item) => item !== id);
    });
  }, [toast]);

  const isInWatchlist = useCallback((id: string) => {
    return watchlist.includes(id);
  }, [watchlist]);

  return (
    <WatchlistContext.Provider
      value={{ watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}
