import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { siteConfig } from "@/data/siteConfig";
import { getSiteUrl } from "@/lib/i18n/config";
import "./globals.css";

const rawGaId = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "").trim();
const GA_MEASUREMENT_ID = /^G-[A-Z0-9]+$/i.test(rawGaId) ? rawGaId : "";

const rawMetaPixelId = (process.env.NEXT_PUBLIC_META_PIXEL_ID || "").trim();
const META_PIXEL_ID = /^\d{6,20}$/.test(rawMetaPixelId) ? rawMetaPixelId : "";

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
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="zaki-ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}',{anonymize_ip:true});`}
            </Script>
          </>
        )}
        {META_PIXEL_ID && (
          <Script id="zaki-meta-pixel-init" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
          </Script>
        )}
      </body>
    </html>
  );
}
