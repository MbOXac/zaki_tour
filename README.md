# Zaki Tours & Adventures

Moroccan tourist agency web application built from scratch on the same full-stack architecture as `tankech`:

- **Framework:** Next.js 16 (App Router, Server & Client Components, ISR caching with `revalidate`)
- **UI & Styling:** React 19, TypeScript 5 (strict), Tailwind CSS v4 (`@tailwindcss/postcss`), Lucide React
- **Fonts & Media:** `next/font/google` (`Inter` + `Cormorant Garamond`) & `next/image` with `FallbackImage`
- **Database & Auth:** Google Cloud Firestore (`firebase-admin`) + Firebase Authentication (`firebase`)
- **Email & Messaging:** Nodemailer (Gmail SMTP with HTML-escaped templates) + Moroccan WhatsApp `wa.me` deep links

## Brand Palette

- Deep Atlas Green: `#173D32`
- Desert Gold: `#D5B46D`
- Warm Sand: `#E9DEC8`
- Pure White: `#FFFFFF`

## Getting Started

1. Copy `.env.example` to `.env.local` and fill in your Firebase Admin, Firebase Client, SMTP, and WhatsApp values (the landing page also runs cleanly without `.env.local` using curated fallback data).
2. Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.
