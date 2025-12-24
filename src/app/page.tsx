import HeroSection from "@/components/content/hero-section";
import ContentCarousel from "@/components/content/content-carousel";
import { contentData, featuredContentId } from "@/lib/data";
import RecommendationsCarousel from "@/components/content/recommendations-carousel";

export default function Home() {
  const featuredContent = contentData.find((c) => c.id === featuredContentId);
  const trendingContent = [...contentData].sort(() => 0.5 - Math.random()).slice(0, 10);
  const newReleases = [...contentData].sort((a,b) => b.year - a.year).slice(0, 10);
  const actionMovies = contentData.filter(c => c.genre.includes("Action")).slice(0,10);
  const sciFiShows = contentData.filter(c => c.genre.includes("Sci-Fi")).slice(0,10);

  return (
    <div className="flex flex-col">
      {featuredContent && <HeroSection content={featuredContent} />}
      <div className="flex flex-col gap-12 md:gap-16 lg:gap-20 py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8">
        <RecommendationsCarousel />
        <ContentCarousel title="Trending Now" contents={trendingContent} />
        <ContentCarousel title="New Releases" contents={newReleases} />
        <ContentCarousel title="Action & Adventure" contents={actionMovies} />
        <ContentCarousel title="Sci-Fi Universe" contents={sciFiShows} />
      </div>
    </div>
  );
}
