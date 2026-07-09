"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=2400&q=90";

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Full-bleed photo */}
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt="Featured dish"
          fill
          priority
          className="object-cover"
          style={{ objectPosition: "center 30%" }}
          sizes="100vw"
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(13,13,13,0.1) 0%, rgba(13,13,13,0.2) 40%, rgba(13,13,13,0.85) 100%)",
          }}
        />
      </div>

      {/* Text content */}
      <div className="relative h-full flex flex-col justify-end px-6 md:px-12 pb-16 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="label mb-4" style={{ color: "var(--text-muted)" }}>
            @sdk.cooking — personal journal
          </p>
          <h1
            style={{
              fontFamily: "var(--font-cormorant)",
              fontStyle: "italic",
              fontWeight: 700,
              fontSize: "clamp(2.5rem, 7vw, 6rem)",
              lineHeight: 0.9,
              letterSpacing: "-0.02em",
              color: "var(--text)",
              maxWidth: "16ch",
            }}
          >
            Five years of cooking, shot by hand.
          </h1>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 right-8 md:right-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <div className="flex flex-col items-center gap-2">
          <div
            className="label"
            style={{ writingMode: "vertical-rl", color: "var(--text-muted)" }}
          >
            scroll
          </div>
          <div
            style={{
              width: 1,
              height: 48,
              background: "var(--text-dim)",
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
