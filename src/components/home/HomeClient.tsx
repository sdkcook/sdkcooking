"use client";

import { useState } from "react";
import { Hero } from "@/components/home/Hero";
import { HorizontalScrollGallery } from "@/components/home/HorizontalScrollGallery";
import { MasonryGrid } from "@/components/home/MasonryGrid";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import type { Dish } from "@/types";

interface HomeClientProps {
  featured: Dish[];
  recent: Dish[];
}

export function HomeClient({ featured, recent }: HomeClientProps) {
  const [lightboxDish, setLightboxDish] = useState<Dish | null>(null);

  return (
    <>
      <Hero />
      <HorizontalScrollGallery dishes={featured} />
      <div
        className="mx-6 md:mx-12"
        style={{ height: 1, background: "var(--text-dim)" }}
      />
      <MasonryGrid
        dishes={recent}
        onPhotoClick={(dish) => setLightboxDish(dish)}
      />
      <footer
        className="px-6 md:px-12 py-12 flex items-center justify-between"
        style={{ borderTop: "1px solid var(--text-dim)" }}
      >
        <span
          style={{
            fontFamily: "var(--font-cormorant)",
            fontStyle: "italic",
            fontWeight: 600,
            fontSize: "1.1rem",
            color: "var(--text-muted)",
          }}
        >
          sdk.cooking
        </span>
        <p className="label" style={{ color: "var(--text-dim)" }}>
          © 2024 — All photos by @sdk.cooking
        </p>
      </footer>
      <GalleryLightbox
        dish={lightboxDish}
        onClose={() => setLightboxDish(null)}
      />
    </>
  );
}