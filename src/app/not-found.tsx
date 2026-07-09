import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="label mb-6" style={{ color: "var(--copper)" }}>
        404
      </p>
      <h1
        style={{
          fontFamily: "var(--font-cormorant)",
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          lineHeight: 0.9,
          color: "var(--text)",
          marginBottom: "1.5rem",
        }}
      >
        Nothing here.
      </h1>
      <p
        style={{
          fontFamily: "var(--font-dm-sans)",
          fontWeight: 300,
          color: "var(--text-muted)",
          marginBottom: "2.5rem",
        }}
      >
        The dish you&apos;re looking for may have been eaten.
      </p>
      <Link
        href="/"
        className="label"
        style={{
          color: "var(--copper)",
          padding: "0.75rem 1.5rem",
          border: "1px solid var(--copper)",
          borderRadius: 2,
        }}
      >
        Back to the kitchen
      </Link>
    </main>
  );
}
