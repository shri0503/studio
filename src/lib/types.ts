export type Content = {
  id: string;
  title: string;
  description: string;
  genre: string[];
  year: number;
  duration: number;
  posterImageId: string;
  heroImageId?: string;
  videoUrl: string;
};
