import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Footer } from "@/components/layout/Footer";
import { Header, SiteHeader } from "@/components/layout/header/Header";
import { Intro, introScript } from "@/components/layout/Intro";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { site, socialProfiles } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Plant nursery in Uttarsanda, Nadiad`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#12200d",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GardenStore",
  name: site.name,
  alternateName: site.gujaratiName,
  url: site.url,
  logo: `${site.url}/images/logo.png`,
  image: `${site.url}/og-default.jpg`,
  description: site.description,
  telephone: site.phone,
  email: site.email,
  foundingDate: String(site.since),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: site.hours.opens,
    closes: site.hours.closes,
  },
  sameAs: socialProfiles.filter((p) => p.url).map((p) => p.url),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the splash script sets data-intro on <html> before React hydrates.
    // The page cannot scroll under the splash or an open plant popup.
    <html
      lang="en"
      className={`${archivo.variable} antialiased scrollbar-gutter-stable has-[dialog[open]]:overflow-hidden data-[intro^=splash]:overflow-hidden`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="flex min-h-dvh flex-col bg-white font-sans text-ink selection:bg-lime selection:text-forest">
        <Intro />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-lime px-4 py-3 font-bold text-forest focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Suspense fallback={<Header pathname={null} />}>
          <SiteHeader />
        </Suspense>
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
