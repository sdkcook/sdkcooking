import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/layout/Nav";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { PageTransition } from "@/components/ui/PageTransition";

export const metadata: Metadata = {
  title: {
    default: "sdk.cooking — Food Photography & Journal",
    template: "%s — sdk.cooking",
  },
  description:
    "A personal food photography journal by @sdk.cooking. 5+ years of cooking, 200+ dishes, documented.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sdkcooking.com",
    siteName: "sdk.cooking",
    images: [
      {
        url: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=1200&q=85",
        width: 1200,
        height: 630,
        alt: "sdk.cooking — Food Photography",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@sdkcooking",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <CustomCursor />
        <Nav />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
