import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { siteConfig } from "@/data/siteConfig";
import { getSiteUrl } from "@/lib/i18n/config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#173D32",
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: `${siteConfig.name} | Atlas Trekking, Sahara Desert & Amazigh Experiences`,
  description:
    "A family-run Moroccan travel agency rooted in Aït Bougmez in the High Atlas. Atlas hiking, Sahara desert adventures, Amazigh cultural experiences, and private multi-day tours.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} overflow-x-clip`}
    >
      <body className="min-h-screen overflow-x-clip bg-white text-forest antialiased">
        {children}
      </body>
    </html>
  );
}
