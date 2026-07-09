"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

const links = [
  { href: "/journal", label: "Journal" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
];

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 60);
  });

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 px-6 md:px-10 py-5 flex items-center justify-between"
      animate={{
        backgroundColor: scrolled
          ? "rgba(13,13,13,0.85)"
          : "rgba(13,13,13,0)",
        backdropFilter: scrolled ? "blur(16px)" : "blur(0px)",
      }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      style={{
        borderBottom: scrolled ? "1px solid rgba(61,58,53,0.4)" : "1px solid transparent",
      }}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 group">
        <span
          className="text-sm"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontStyle: "italic",
            fontWeight: 600,
            fontSize: "1.2rem",
            color: "var(--text)",
            letterSpacing: "-0.01em",
          }}
        >
          sdk.cooking
        </span>
      </Link>

      {/* Nav links */}
      <nav className="flex items-center gap-8">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`nav-link hidden md:block ${pathname.startsWith(link.href) ? "active" : ""}`}
          >
            {link.label}
          </Link>
        ))}
        <a
          href="https://instagram.com/sdk.cooking"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram @sdk.cooking"
          className="text-muted hover:text-[#F0EBE1] transition-colors"
          style={{ color: "var(--text-muted)" }}
        >
          <Instagram size={16} strokeWidth={1.5} />
        </a>
      </nav>
    </motion.header>
  );
}
