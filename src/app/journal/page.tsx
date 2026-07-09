import Image from "next/image";
import Link from "next/link";
import { getAllPosts, formatDate } from "@/lib/content";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Journal",
  description: "Writing about food, technique, and the act of cooking.",
};

export default function JournalPage() {
  const posts = getAllPosts();

  return (
    <main className="pt-28 pb-20 px-6 md:px-12 min-h-screen">
      <div className="mb-16">
        <p className="label mb-4" style={{ color: "var(--copper)" }}>
          Thoughts & Technique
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
          }}
        >
          Journal
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {posts.map((post, i) => (
          <ScrollReveal key={post.slug} delay={i * 0.08}>
            <Link href={`/journal/${post.slug}`} className="group block">
              <article className="relative overflow-hidden rounded-sm" style={{ background: "var(--bg-surface)" }}>
                {/* Cover image with gradient */}
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    loading="lazy"
                  />
                  {/* Bottom gradient */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(13,13,13,0.95) 0%, rgba(13,13,13,0.4) 50%, transparent 100%)",
                    }}
                  />
                  {/* Text overlaid at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="label mb-2" style={{ color: "var(--copper)" }}>
                      {formatDate(post.date)} — {post.readTime}
                    </p>
                    <h2
                      style={{
                        fontFamily: "var(--font-cormorant)",
                        fontStyle: "italic",
                        fontWeight: 700,
                        fontSize: "clamp(1.3rem, 2vw, 1.7rem)",
                        lineHeight: 1.05,
                        color: "var(--text)",
                        transition: "color 0.2s ease",
                      }}
                    >
                      {post.title}
                    </h2>
                  </div>
                </div>

                {/* Excerpt */}
                <div className="p-5 pt-4">
                  <p
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      fontWeight: 300,
                      fontSize: "0.875rem",
                      lineHeight: 1.6,
                      color: "var(--text-muted)",
                    }}
                  >
                    {post.excerpt}
                  </p>
                  <div
                    className="flex flex-wrap gap-2 mt-4"
                  >
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="label"
                        style={{
                          padding: "0.2rem 0.6rem",
                          border: "1px solid var(--text-dim)",
                          borderRadius: 999,
                          color: "var(--text-muted)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </main>
  );
}
