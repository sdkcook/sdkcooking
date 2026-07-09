import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getDishById, getAllPosts, formatDate } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

interface PostPageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const result = getPostBySlug(params.slug);
  if (!result) return {};
  return {
    title: result.post.title,
    description: result.post.excerpt,
    openGraph: {
      images: [{ url: result.post.coverImage }],
    },
  };
}

export default function PostPage({ params }: PostPageProps) {
  const result = getPostBySlug(params.slug);
  if (!result) notFound();

  const { post, content } = result;
  const dish = post.dishId ? getDishById(post.dishId) : null;
  const html = renderMarkdown(content);

  return (
    <main className="min-h-screen">
      {/* Full-bleed hero */}
      <div className="relative h-[65vh] w-full overflow-hidden">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
          style={{ objectPosition: "center 40%" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(13,13,13,0.2) 0%, rgba(13,13,13,0.9) 100%)",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 px-6 md:px-16 pb-12 max-w-3xl">
          <p className="label mb-4" style={{ color: "var(--copper)" }}>
            {formatDate(post.date)} — {post.readTime}
          </p>
          <h1
            style={{
              fontFamily: "var(--font-cormorant)",
              fontStyle: "italic",
              fontWeight: 700,
              fontSize: "clamp(2rem, 5vw, 4rem)",
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              color: "var(--text)",
            }}
          >
            {post.title}
          </h1>
        </div>
      </div>

      {/* Back link */}
      <div className="px-6 md:px-16 pt-10">
        <Link
          href="/journal"
          className="flex items-center gap-2 label"
          style={{ color: "var(--text-muted)" }}
        >
          <ArrowLeft size={12} />
          Journal
        </Link>
      </div>

      {/* Content */}
      <article className="px-6 md:px-16 py-12">
        <div
          className="prose-journal"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>

      {/* Tags */}
      {post.tags.length > 0 && (
        <div className="px-6 md:px-16 pb-12 max-w-3xl">
          <div
            style={{ height: 1, background: "var(--text-dim)", marginBottom: "2rem" }}
          />
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="label"
                style={{
                  padding: "0.4rem 0.9rem",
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
      )}

      {/* Related dish */}
      {dish && (
        <div
          className="px-6 md:px-16 py-12"
          style={{ borderTop: "1px solid var(--text-dim)" }}
        >
          <p className="label mb-6" style={{ color: "var(--copper)" }}>
            The dish
          </p>
          <Link
            href={`/gallery?dish=${dish.id}`}
            className="flex items-start gap-6 group max-w-lg"
          >
            <div className="relative w-24 h-24 flex-shrink-0 rounded-sm overflow-hidden">
              <Image
                src={dish.image}
                alt={dish.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                sizes="96px"
              />
            </div>
            <div>
              <h3
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontStyle: "italic",
                  fontWeight: 600,
                  fontSize: "1.5rem",
                  color: "var(--text)",
                  lineHeight: 1.1,
                  marginBottom: "0.5rem",
                  transition: "color 0.2s",
                }}
              >
                {dish.title}
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontWeight: 300,
                  fontSize: "0.875rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.5,
                }}
              >
                {dish.description.slice(0, 100)}…
              </p>
            </div>
          </Link>
        </div>
      )}
    </main>
  );
}
