import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/Toaster";
import CookieConsent from "@/components/CookieConsent";
import MotionSettings from "@/components/MotionSettings";
import { barlowCondensed, dmSans, jetbrainsMono } from "@/lib/fonts";
import { site, SITE_URL } from "@/lib/seo/pages";
import "@/styles/index.css";

// Tags shared by every page. Each page adds its own title, description,
// canonical, Open Graph, Twitter and robots tags with pageMetadata().
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  authors: [{ name: site.name }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  other: {
    language: "English",
    "geo.region": "US-VA",
    "geo.placename": "Norfolk, Virginia",
    "geo.position": "36.8508;-76.2859",
    ICBM: "36.8508, -76.2859",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090b",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${barlowCondensed.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta httpEquiv="content-language" content="en-us" />
        {/* Trackers are not loaded here: <CookieConsent> adds them only after the visitor accepts (src/lib/consent.ts). */}
        {/* Content fades in with JavaScript (motion). Without it, show everything as-is. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <MotionSettings>
          <div className="min-h-screen bg-background text-foreground flex flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </MotionSettings>
        <Toaster position="top-center" />
        <CookieConsent />
      </body>
    </html>
  );
}
