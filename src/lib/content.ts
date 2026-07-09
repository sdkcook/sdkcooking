import type { Dish, Post } from "@/types";

// Gallery data - imported directly to avoid fs issues
import galleryData from "../../data/gallery.json";

export function getAllDishes(): Dish[] {
  return galleryData as Dish[];
}

export function getFeaturedDishes(): Dish[] {
  return getAllDishes().filter((d) => d.featured);
}

export function getDishById(id: string): Dish | undefined {
  return getAllDishes().find((d) => d.id === id);
}

export function getAllTags(): string[] {
  const dishes = getAllDishes();
  const tags = new Set<string>();
  dishes.forEach((d) => d.tags.forEach((t) => tags.add(t)));
  return Array.from(tags).sort();
}

export function getAllPosts(): Post[] {
  return [];
}

export function getPostBySlug(_slug: string): { post: Post; content: string } | null {
  return null;
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}