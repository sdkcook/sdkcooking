# sdk.cooking

Personal food photography and cooking blog for [@sdk.cooking](https://instagram.com/sdk.cooking).

Built with Next.js 14 (App Router), Tailwind CSS, and Framer Motion.

---

## Quick Start

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deploying to Vercel

1. Push this repo to GitHub/GitLab
2. Import into [Vercel](https://vercel.com/new)
3. Vercel auto-detects Next.js — no config needed
4. Deploy

---

## Adding New Dishes (Gallery)

Edit `data/gallery.json`. Each entry follows this schema:

```json
{
  "id": "unique-kebab-case-id",
  "title": "Dish Name",
  "description": "One to three sentence description of the dish and how it was made.",
  "tags": ["Primary Category", "Cuisine", "Technique"],
  "date": "YYYY-MM-DD",
  "image": "https://your-image-url.com/photo.jpg",
  "featured": false,
  "journalPost": "journal-post-slug-if-exists"
}
```

### Field reference

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique identifier, URL-safe (kebab-case) |
| `title` | string | Dish name as displayed |
| `description` | string | Used in lightbox — 1-3 sentences |
| `tags` | string[] | First tag shown as category label; used for filtering |
| `date` | string | ISO date `YYYY-MM-DD` |
| `image` | string | Full URL to high-res photo (min 1200px wide) |
| `featured` | boolean | If `true`, appears in the homepage horizontal scroll gallery |
| `journalPost` | string \| null | Slug of a related journal post, or `null` |

### Available tags (add new ones freely)

`Pasta`, `Desserts`, `Seafood`, `Beef`, `Lamb`, `Pork`, `Vegetarian`, `Japanese`, `Italian`, `French`, `Korean`, `Chinese`, `Middle Eastern`, `Asian`, `Baking`, `Street Food`, `Slow Cook`, `Smoking`, `Bread`, `Rice`, `Salad`, `Ramen`, `Small Plates`, `Summer`

---

## Adding New Journal Posts

Create a new `.mdx` file in `src/content/posts/`:

```
src/content/posts/your-post-slug.mdx
```

Required frontmatter:

```mdx
---
title: "Post Title"
date: "2024-12-01"
coverImage: "https://your-image-url.com/cover.jpg"
excerpt: "One sentence description for the card preview."
tags: ["Tag1", "Tag2"]
dishId: "related-dish-id-or-null"
readTime: "5 min"
---

Your content here. Markdown is supported.

## Section Heading

Paragraph text.

---

Horizontal rule for section breaks.
```

### Markdown supported

- `## Heading` — H2 section heading
- `**bold**` — bold text  
- `*italic*` — italic text
- `---` — horizontal rule
- Blank lines between paragraphs

### Slug

The filename (without `.mdx`) becomes the URL slug:
- `my-post.mdx` → `/journal/my-post`

---

## Image Recommendations

- **Gallery**: Minimum 1200px wide, square or portrait crops work best
- **Journal covers**: Minimum 1600px wide, landscape preferred
- **Format**: JPEG, quality 85%
- **Hosting**: Vercel Blob, Cloudinary, or direct Unsplash URLs

When swapping placeholder Unsplash photos for real photos:
1. Upload to your image host
2. Replace the `image` URL in `data/gallery.json` or post frontmatter
3. Redeploy

---

## Project Structure

```
sdkcooking/
├── data/
│   └── gallery.json          # All dish data
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout, nav, fonts
│   │   ├── page.tsx           # Homepage
│   │   ├── gallery/
│   │   │   └── page.tsx       # Gallery with filters
│   │   ├── journal/
│   │   │   ├── page.tsx       # Journal index
│   │   │   └── [slug]/
│   │   │       └── page.tsx   # Individual post
│   │   └── about/
│   │       └── page.tsx       # About page
│   ├── components/
│   │   ├── home/
│   │   │   ├── Hero.tsx                  # Full-screen hero
│   │   │   ├── HorizontalScrollGallery.tsx  # Signature scroll section
│   │   │   ├── MasonryGrid.tsx           # Recent dishes grid
│   │   │   └── HomeClient.tsx            # Client wrapper
│   │   ├── gallery/
│   │   │   ├── GalleryClient.tsx         # Filterable gallery
│   │   │   └── GalleryLightbox.tsx       # Dish detail lightbox
│   │   ├── layout/
│   │   │   └── Nav.tsx                   # Sticky nav
│   │   └── ui/
│   │       ├── CustomCursor.tsx          # Copper cursor dot
│   │       ├── PageTransition.tsx        # Framer Motion transitions
│   │       └── ScrollReveal.tsx          # Scroll-triggered reveals
│   ├── content/
│   │   └── posts/                        # MDX journal posts
│   ├── lib/
│   │   ├── content.ts                    # Data reading utilities
│   │   └── markdown.ts                   # Markdown renderer
│   └── types/
│       └── index.ts                      # TypeScript types
└── README.md
```

---

## Design System

| Token | Value | Use |
|-------|-------|-----|
| `--bg` | `#0D0D0D` | Page background |
| `--bg-elevated` | `#141414` | Cards, lightbox |
| `--bg-surface` | `#1A1A1A` | Subtle surfaces |
| `--text` | `#F0EBE1` | Primary text |
| `--text-muted` | `#8A8478` | Secondary text, labels |
| `--text-dim` | `#3D3A35` | Dividers, borders |
| `--copper` | `#C8803A` | Accent: hovers, active states, highlights |

**Fonts:**
- Display: Cormorant Garamond (italic, bold)
- Body/UI: DM Sans
- Labels/metadata: DM Mono (uppercase, tracked)

---

## Instagram Basic Display API

To replace the About page placeholder grid with a live Instagram feed:

1. Create a Facebook Developer App at [developers.facebook.com](https://developers.facebook.com)
2. Add "Instagram Basic Display" product
3. Generate a long-lived access token
4. Add `INSTAGRAM_ACCESS_TOKEN` to your Vercel environment variables
5. Replace the static grid in `src/app/about/page.tsx` with a fetch to:
   ```
   https://graph.instagram.com/me/media?fields=id,media_url,thumbnail_url,permalink,media_type&access_token=${process.env.INSTAGRAM_ACCESS_TOKEN}
   ```

---

## Performance Notes

- All images use Next.js `<Image>` with lazy loading
- Masonry grid items stagger into view with scroll reveals
- Horizontal gallery uses `will-change: transform` for GPU acceleration
- `prefers-reduced-motion` respected: all animations disabled
- Lighthouse target: 90+

---

## License

Photos are placeholder images from Unsplash. Replace with your own before going live. Code: MIT.
