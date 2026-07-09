import Image from "next/image";
import Link from "next/link";
import { Instagram, Mail } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Eight years of cooking. 200+ dishes. A home kitchen.",
};

const STATS = [
  { value: "8+", label: "Years cooking" },
  { value: "200+", label: "Dishes documented" },
  { value: "Weekly", label: "Posting" },
];

const PHILOSOPHY = [
  {
    heading: "Every recipe gets a photo.",
    body: "Every dish is photographed before it's eaten. It makes me appreciate what I've created. Looking back through old photos is like flipping through a scrapbook.",
  },
  {
    heading: "Home cooking.",
    body: "No professional equipment. No studio lighting. One oven, whatever natural light comes through the window, and plenty of trial and error.",
  },
  {
    heading: "Constant exploration.",
    body: "Nduja one week, miso the next, then back to a classic French tart. I don't stick to one cuisine because my favourite part of cooking is always discovering something new.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero section */}
      <section className="px-6 md:px-12 py-16 grid md:grid-cols-2 gap-12 items-start max-w-7xl mx-auto">
        {/* Photo */}
        <ScrollReveal>
          <div className="relative aspect-[3/4] rounded-sm overflow-hidden" style={{ background: "var(--bg-surface)" }}>
            <Image
              src="/photos/everythingbagels.jpg"
              alt="Cooking in the kitchen"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <div
              className="absolute bottom-0 left-0 right-0 p-6"
              style={{
                background: "linear-gradient(to top, rgba(13,13,13,0.8) 0%, transparent 100%)",
              }}
            >
              <p className="label" style={{ color: "var(--copper)" }}>
                @sdk.cooking
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Text */}
        <div className="flex flex-col justify-center md:pt-12">
          <ScrollReveal delay={0.1}>
            <p className="label mb-6" style={{ color: "var(--copper)" }}>
              About
            </p>
            <h1
              style={{
                fontFamily: "var(--font-cormorant)",
                fontStyle: "italic",
                fontWeight: 700,
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                lineHeight: 0.9,
                letterSpacing: "-0.02em",
                color: "var(--text)",
                marginBottom: "2rem",
              }}
            >
              Eight years of cooking, shot by hand.
            </h1>
            <p
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontWeight: 300,
                fontSize: "clamp(1rem, 1.3vw, 1.125rem)",
                lineHeight: 1.75,
                color: "var(--text-muted)",
                marginBottom: "1.5rem",
              }}
            >
              I've been cooking for as long as I can remember, inspired by a family passionate about food, travel, and culture. During COVID, I suddenly had the time to learn, practice, and really develop my cooking, experimenting and creating for family, friends, gifts, and even pets. I started posting what I made in 2018 without giving it much thought.
            </p>
            <p
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontWeight: 300,
                fontSize: "clamp(1rem, 1.3vw, 1.125rem)",
                lineHeight: 1.75,
                color: "var(--text-muted)",
                marginBottom: "1.5rem",
              }}
            >
              Eight years later, it's become something I can't imagine stopping. I love perfecting recipes I've made dozens of times, creating new ones, tracking down old family recipes, and exploring my Cypriot and Swiss identity through food.
            </p>
            <p
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontWeight: 300,
                fontSize: "clamp(1rem, 1.3vw, 1.125rem)",
                lineHeight: 1.75,
                color: "var(--text-muted)",
              }}
            >
              This site is where I keep it all. A collection of recipes, stories, and photographs from the dishes that have shaped me, and the ones I'm still discovering.
            </p>
          </ScrollReveal>

          {/* Stats */}
          <ScrollReveal delay={0.2}>
            <div
              className="grid grid-cols-3 gap-6 mt-12 pt-12"
              style={{ borderTop: "1px solid var(--text-dim)" }}
            >
              {STATS.map((s) => (
                <div key={s.label}>
                  <p
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontWeight: 700,
                      fontSize: "clamp(2rem, 3vw, 2.8rem)",
                      color: "var(--copper)",
                      lineHeight: 0.9,
                      marginBottom: "0.5rem",
                    }}
                  >
                    {s.value}
                  </p>
                  <p className="label" style={{ color: "var(--text-muted)" }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Philosophy */}
      <section
        className="px-6 md:px-12 py-20"
        style={{ borderTop: "1px solid var(--text-dim)" }}
      >
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <p className="label mb-4" style={{ color: "var(--copper)" }}>
              Philosophy
            </p>
            <h2
              style={{
                fontFamily: "var(--font-cormorant)",
                fontStyle: "italic",
                fontWeight: 700,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                lineHeight: 0.95,
                color: "var(--text)",
                marginBottom: "3rem",
                maxWidth: "16ch",
              }}
            >
              How I think about cooking
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-10">
            {PHILOSOPHY.map((p, i) => (
              <ScrollReveal key={p.heading} delay={i * 0.1}>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontStyle: "italic",
                      fontWeight: 600,
                      fontSize: "1.6rem",
                      color: "var(--text)",
                      marginBottom: "1rem",
                      lineHeight: 1.1,
                    }}
                  >
                    {p.heading}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      fontWeight: 300,
                      fontSize: "0.95rem",
                      lineHeight: 1.75,
                      color: "var(--text-muted)",
                    }}
                  >
                    {p.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram feed placeholder */}
      <section
        className="px-6 md:px-12 py-20"
        style={{ borderTop: "1px solid var(--text-dim)", background: "var(--bg-elevated)" }}
      >
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="label mb-3" style={{ color: "var(--copper)" }}>
                  Instagram
                </p>
                <h2
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontStyle: "italic",
                    fontWeight: 700,
                    fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
                    lineHeight: 0.95,
                    color: "var(--text)",
                  }}
                >
                  @sdk.cooking
                </h2>
              </div>
              <a
                href="https://instagram.com/sdk.cooking"
                target="_blank"
                rel="noopener noreferrer"
                className="label hidden md:flex items-center gap-2"
                style={{ color: "var(--text-muted)" }}
              >
                <Instagram size={14} />
                Follow
              </a>
            </div>
          </ScrollReveal>

          {/* Instagram grid placeholder — replace with Instagram Basic Display API */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {[
              "/photos/tangerineicecream.jpg",
              "/photos/mangoicecream.jpg",
              "/photos/baguette.jpg",
              "/photos/chococake.jpg",
              "/photos/gruyerewaffles.jpg",
              "/photos/chickenmeatballs.jpg",
            ].map((src, i) => (
              <ScrollReveal key={i} delay={i * 0.06}>
                <a
                  href="https://instagram.com/sdk.cooking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="photo-card block aspect-square rounded-sm overflow-hidden"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={src}
                      alt={`Instagram post ${i + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-[1.05]"
                      sizes="(max-width: 768px) 33vw, 16vw"
                    />
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="px-6 md:px-12 py-20"
        style={{ borderTop: "1px solid var(--text-dim)" }}
      >
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="max-w-xl">
              <p className="label mb-4" style={{ color: "var(--copper)" }}>
                Collab & Contact
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontStyle: "italic",
                  fontWeight: 700,
                  fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
                  lineHeight: 0.95,
                  color: "var(--text)",
                  marginBottom: "1.5rem",
                }}
              >
                Let&apos;s work together
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontWeight: 300,
                  fontSize: "1rem",
                  lineHeight: 1.75,
                  color: "var(--text-muted)",
                  marginBottom: "2.5rem",
                }}
              >
                Open to food brand partnerships and content development.
              </p>
              <a
                href="mailto:sophiakalochoritis@outlook.com"
                className="inline-flex items-center gap-3 label"
                style={{
                  color: "var(--copper)",
                  padding: "1rem 1.5rem",
                  border: "1px solid var(--copper)",
                  borderRadius: 2,
                  transition: "background 0.2s ease",
                  letterSpacing: "0.12em",
                }}
              >
                <Mail size={13} />
                sophiakalochoritis@outlook.com
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
