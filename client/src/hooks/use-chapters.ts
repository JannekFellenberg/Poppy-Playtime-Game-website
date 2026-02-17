import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

// Static data for the frontend since the backend is just a skeleton for now.
// In a real app, this would come from the API, but we need specific images and layout logic.
export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  imageUrl: string;
  price: string;
  isReleased: boolean;
  releaseDate?: string;
}

// Map static assets to chapters
import chapter1Img from "@assets/IMG_7520_1771369717942.png";
import chapter2Img from "@assets/IMG_7519_1771369717942.png";
import chapter3Img from "@assets/IMG_7518_1771369717942.png";
import chapter4Img from "@assets/IMG_7517_1771369717942.png";
import chapter5Img from "@assets/AD62BDCF-6B6E-4C24-A1BC-292326ADE250_1771369717942.png";

const STATIC_CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: "POPPY PLAYTIME",
    subtitle: "CHAPTER 1",
    imageUrl: chapter1Img,
    price: "Free",
    isReleased: true
  },
  {
    id: 2,
    title: "POPPY PLAYTIME",
    subtitle: "CHAPTER 2",
    imageUrl: chapter2Img,
    price: "9,75 €",
    isReleased: true
  },
  {
    id: 3,
    title: "POPPY PLAYTIME",
    subtitle: "CHAPTER 3",
    imageUrl: chapter3Img,
    price: "13,75 €",
    isReleased: true
  },
  {
    id: 4,
    title: "POPPY PLAYTIME",
    subtitle: "CHAPTER 4",
    imageUrl: chapter4Img,
    price: "19,75 €",
    isReleased: true
  },
  {
    id: 5,
    title: "POPPY PLAYTIME",
    subtitle: "CHAPTER 5",
    imageUrl: chapter5Img,
    price: "",
    isReleased: false,
    releaseDate: "2027-01-01T00:00:00" // Early 2027
  }
];

export function useChapters() {
  // We'll use the static data directly for the UI requirement, 
  // but wrap it in a useQuery structure to mimic API behavior or allow future integration.
  return useQuery({
    queryKey: [api.chapters.list.path],
    queryFn: async () => {
      // In a real scenario:
      // const res = await fetch(api.chapters.list.path);
      // return await res.json();
      
      // For this design task:
      return STATIC_CHAPTERS;
    },
    initialData: STATIC_CHAPTERS
  });
}
