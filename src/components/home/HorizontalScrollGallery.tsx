"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import type { Dish } from "@/types";

interface HorizontalScrollGalleryProps {
  dishes: Dish[];
}

export function HorizontalScrollGallery({ dishes }: HorizontalScrollGalleryProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (isMobile || !trackRef.current || !sectionRef.current) return;

    const track = trackRef.current;
    const maxScroll = track.scrollWidth - track.parentElement!.clientWidth;
    const translateX = -(latest * maxScroll * 1.15);
    track.style.transform = `translateX(${translateX}px)`;
  });

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: isMobile ? "auto" : "300vh" }}
    >
      {/* Section label */}
      <div
        className="sticky top-0 pt-20"
        style={{
          height: isMobile ? "auto" : "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div className="px-6 md:px-12 mb-8 flex items-end justify-between">
          <div>
            <p className="label mb-3" style={{ color: "var(--copper)" }}>
              Featured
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
              The Archive
            </h2>
          </div>
          {!isMobile && (
            <p className="label hidden md:block" style={{ color: "var(--text-muted)" }}>
              scroll to explore →
            </p>
          )}
        </div>

        {/* Gallery track */}
        <div className="h-scroll-container px-6 md:px-12">
          <div
            ref={trackRef}
            className={`h-scroll-track ${isMobile ? "flex-wrap" : ""}`}
            style={{
              transition: isMobile ? "none" : "transform 0.1s linear",
              flexWrap: isMobile ? "nowrap" : "nowrap",
              overflowX: isMobile ? "auto" : "visible",
              paddingBottom: isMobile ? "1rem" : 0,
            }}
          >
            {dishes.map((dish, i) => (
              <ScrollCard key={dish.id} dish={dish} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ScrollCard({ dish, index }: { dish: Dish; index: number }) {
  const heights = ["h-80", "h-96", "h-72", "h-88", "h-80", "h-96", "h-72", "h-88"];
  const height = heights[index % heights.length];

  return (
    <Link href={`/gallery?dish=${dish.id}`}>
      <div
        className={`photo-card flex-shrink-0 ${height} rounded-sm overflow-hidden`}
        style={{ width: "clamp(240px, 28vw, 380px)" }}
      >
        <Image
          src={dish.image}
          alt={dish.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 240px, 28vw"
          style={{ transition: "transform 0.8s cubic-bezier(0.16,1,0.3,1)" }}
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
              fontSize: "1.4rem",
              color: "var(--text)",
              lineHeight: 1.1,
            }}
          >
            {dish.title}
          </h3>
        </div>
      </div>
    </Link>
  );
}
