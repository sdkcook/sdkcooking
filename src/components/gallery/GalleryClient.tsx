"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Masonry from "react-masonry-css";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import type { Dish } from "@/types";

interface GalleryClientProps {
  dishes: Dish[];
  allTags: string[];
  initialDishId?: string | null;
}

const breakpointCols = {
  default: 3,
  1280: 3,
  900: 2,
  640: 2,
  480: 1,
};

export function GalleryClient({
  dishes,
  allTags,
  initialDishId,
}: GalleryClientProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [lightboxDish, setLightboxDish] = useState<Dish | null>(
    initialDishId ? dishes.find((d) => d.id === initialDishId) || null : null
  );

  const filtered = useMemo(() => {
    if (!activeTag) return dishes;
    return dishes.filter((d) => d.tags.includes(activeTag));
  }, [dishes, activeTag]);

  return (
    <main className="pt-28 pb-20 px-6 md:px-12 min-h-screen">
      {/* Page header */}
      <div className="mb-12">
        <p className="label mb-4" style={{ color: "var(--copper)" }}>
          200+ Dishes
        </p>
        <h1
          style={{
            fontFamily: "var(--font-cormorant)",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            lineHeight: 0.9,
            letterSpacing: "-0.02em",
            color: "var(--text)",
            marginBottom: "2.5rem",
          }}
        >
          The Gallery
        </h1>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2">
          <button
            className={`filter-pill ${!activeTag ? "active" : ""}`}
            onClick={() => setActiveTag(null)}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              className={`filter-pill ${activeTag === tag ? "active" : ""}`}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTag || "all"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Masonry
            breakpointCols={breakpointCols}
            className="masonry-grid"
            columnClassName="masonry-grid-column"
          >
            {filtered.map((dish, i) => (
              <ScrollReveal key={dish.id} delay={Math.min(i * 0.04, 0.3)}>
                <div
                  className="photo-card group cursor-pointer rounded-sm overflow-hidden"
                  style={{ background: "var(--bg-surface)" }}
                  onClick={() => setLightboxDish(dish)}
                >
                  <div className="relative w-full aspect-[3/4]">
                    <Image
                      src={dish.image}
                      alt={dish.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      sizes="(max-width: 480px) 100vw, (max-width: 900px) 50vw, 33vw"
                      loading="lazy"
                    />
                    <div className="photo-card-overlay" />
                    <div className="photo-card-title">
                      <p className="label mb-1" style={{ color: "var(--copper)" }}>
                        {dish.tags[0]}
                      </p>
                      <h3
                        style={{
                          fontFamily: "var(--font-cormorant)",
                          fontStyle: "italic",
                          fontWeight: 600,
                          fontSize: "1.25rem",
                          color: "var(--text)",
                          lineHeight: 1.1,
                        }}
                      >
                        {dish.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </Masonry>
        </motion.div>
      </AnimatePresence>

      <GalleryLightbox
        dish={lightboxDish}
        onClose={() => setLightboxDish(null)}
      />
    </main>
  );
}
