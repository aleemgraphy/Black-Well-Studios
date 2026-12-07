import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import { site } from "@/lib/site";

const displayFont = localFont({
  src: "../public/fonts/space-grotesk-latin.woff2",
  variable: "--font-display",
  weight: "300 700",
  style: "normal",
  display: "swap",
});

const bodyFont = localFont({
  src: "../public/fonts/dm-sans-latin.woff2",
  variable: "--font-body",
  weight: "100 1000",
  style: "normal",
  display: "swap",
});

const serifFont = localFont({
  src: [
    {
      path: "../public/fonts/instrument-serif-latin-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/instrument-serif-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Black Well Studios — Film & visual storytelling in East Africa",
    template: "%s — Black Well Studios",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "film production Uganda",
    "documentary studio Kampala",
    "East Africa production company",
    "branded film Uganda",
    "cinematographer Kampala",
    "post-production East Africa",
    "impact film",
    "Black Well Studios",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: site.url,
    siteName: site.name,
    title: "Black Well Studios — Film & visual storytelling in East Africa",
    description: site.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Black Well Studios — We make work people remember.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Black Well Studios — Film & visual storytelling in East Africa",
    description: site.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "film production",
};

export const viewport: Viewport = {
  themeColor: "#0a0a09",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} ${serifFont.variable}`}
    >
      <body id="top">
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="site-main">
          {children}
        </main>
        <SiteFooter />
        <ScrollReveal />
      </body>
    </html>
  );
}
