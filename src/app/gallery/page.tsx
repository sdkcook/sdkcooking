import { getAllDishes, getAllTags } from "@/lib/content";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description: "All 200+ dishes by @sdk.cooking — filterable by category.",
};

export const dynamic = "force-dynamic";

interface GalleryPageProps {
  searchParams: { dish?: string };
}

export default function GalleryPage({ searchParams }: GalleryPageProps) {
  const dishes = getAllDishes();
  const allTags = getAllTags();

  return (
    <GalleryClient
      dishes={dishes}
      allTags={allTags}
      initialDishId={searchParams.dish || null}
    />
  );
}