"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import { useEffect } from "react";
import type { Dish } from "@/types";
import { formatDate } from "@/lib/content";

interface GalleryLightboxProps {
  dish: Dish | null;
  onClose: () => void;
}

export function GalleryLightbox({ dish, onClose }: GalleryLightboxProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (dish) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [dish]);

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          style={{ background: "rgba(13,13,13,0.95)", backdropFilter: "blur(20px)" }}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 p-2 transition-colors"
            style={{ color: "var(--text-muted)" }}
            aria-label="Close"
          >
            <X size={20} strokeWidth={1.5} />
          </button>

          <motion.div
            className="relative w-full max-w-6xl mx-4 md:mx-8 grid md:grid-cols-[1fr_340px] gap-0 rounded-sm overflow-hidden"
            initial={{ scale: 0.96, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.97, y: 8 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{ background: "var(--bg-elevated)", maxHeight: "90vh" }}
          >
            {/* Photo */}
            <div className="relative h-[50vh] md:h-auto md:min-h-[70vh]">
              <Image
                src={dish.image}
                alt={dish.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 65vw"
              />
            </div>

            {/* Info panel */}
            <div
              className="p-8 flex flex-col justify-between overflow-y-auto"
              style={{ background: "var(--bg-elevated)" }}
            >
              <div>
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {dish.tags.map((tag) => (
                    <span
                      key={tag}
                      className="label"
                      style={{
                        padding: "0.3rem 0.75rem",
                        border: "1px solid var(--text-dim)",
                        borderRadius: 999,
                        color: "var(--text-muted)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h2
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontStyle: "italic",
                    fontWeight: 700,
                    fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                    lineHeight: 0.95,
                    color: "var(--text)",
                    marginBottom: "1.5rem",
                  }}
                >
                  {dish.title}
                </h2>

                {/* Date */}
                <p className="label mb-6" style={{ color: "var(--text-muted)" }}>
                  {formatDate(dish.date)}
                </p>

                {/* Description */}
                <p
                  style={{
                    fontFamily: "var(--font-dm-sans)",
                    fontWeight: 300,
                    fontSize: "0.95rem",
                    lineHeight: 1.7,
                    color: "var(--text-muted)",
                  }}
                >
                  {dish.description}
                </p>
              </div>

              {/* Journal link */}
              {dish.journalPost && (
                <Link
                  href={`/journal/${dish.journalPost}`}
                  className="flex items-center gap-2 mt-8 group"
                  style={{ color: "var(--copper)" }}
                >
                  <span
                    className="label"
                    style={{
                      color: "var(--copper)",
                      transition: "letter-spacing 0.2s ease",
                    }}
                  >
                    Read in the journal
                  </span>
                  <ExternalLink
                    size={12}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
