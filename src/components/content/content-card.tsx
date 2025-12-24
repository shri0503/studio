"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import type { Content } from "@/lib/types";
import { imageMap } from "@/lib/data";
import WatchlistButton from "./watchlist-button";

interface ContentCardProps {
  content: Content;
}

export default function ContentCard({ content }: ContentCardProps) {
  const poster = imageMap.get(content.posterImageId);

  if (!poster) return null;

  return (
    <Link href={`/watch/${content.id}`} className="block group relative">
      <motion.div 
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
        className="aspect-[2/3] w-full overflow-hidden rounded-lg shadow-lg"
      >
        <Image
          src={poster.imageUrl}
          alt={`Poster for ${content.title}`}
          width={500}
          height={750}
          className="h-full w-full object-cover"
          data-ai-hint={poster.imageHint}
        />
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
          <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <h3 className="font-bold text-white text-sm line-clamp-2">{content.title}</h3>
            <p className="text-xs text-neutral-400">{content.genre.join(', ')}</p>
            <div className="mt-2">
              <WatchlistButton contentId={content.id} size="sm" />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
