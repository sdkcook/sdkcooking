"use client";

import Image from "next/image";
import Link from "next/link";
import Masonry from "react-masonry-css";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { Dish } from "@/types";

interface MasonryGridProps {
  dishes: Dish[];
  onPhotoClick?: (dish: Dish) => void;
}

const breakpointCols = {
  default: 3,
  1280: 3,
  900: 2,
  640: 1,
};

export function MasonryGrid({ dishes, onPhotoClick }: MasonryGridProps) {
  return (
    <section className="px-6 md:px-12 py-20">
      <div className="flex items-end justify-between mb-12">
        <div>
          <p className="label mb-3" style={{ color: "var(--copper)" }}>
            Recent
          </p>
          <h2
            style={{
              fontFamily: "var(--font-cormorant)",
              fontStyle: "italic",
              fontWeight: 700,
              fontSize: "clamp(2rem, 4vw, 3rem)",
              lineHeight: 0.95,
              color: "var(--text)",
            }}
          >
            Latest Dishes
          </h2>
        </div>
        <Link
          href="/gallery"
          className="label hidden md:block"
          style={{ color: "var(--text-muted)" }}
        >
          View all →
        </Link>
      </div>

      <Masonry
        breakpointCols={breakpointCols}
        className="masonry-grid"
        columnClassName="masonry-grid-column"
      >
        {dishes.map((dish, i) => (
          <ScrollReveal key={dish.id} delay={i * 0.07} distance={32}>
            <MasonryCard dish={dish} onClick={() => onPhotoClick?.(dish)} />
          </ScrollReveal>
        ))}
      </Masonry>
    </section>
  );
}

function MasonryCard({
  dish,
  onClick,
}: {
  dish: Dish;
  onClick: () => void;
}) {
  const aspectRatios = [
    "aspect-[3/4]",
    "aspect-square",
    "aspect-[4/5]",
    "aspect-[3/4]",
    "aspect-[4/3]",
    "aspect-square",
  ];

  return (
    <div
      className="photo-card group cursor-pointer rounded-sm overflow-hidden bg-[var(--bg-surface)]"
      onClick={onClick}
    >
      <div className="relative w-full aspect-[3/4]">
        <Image
          src={dish.image}
          alt={dish.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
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
  );
}
