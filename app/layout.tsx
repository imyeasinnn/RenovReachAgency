import type { Metadata } from "next";
import "./globals.css";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { BookingProvider } from "@/components/booking/Booking";
import { StickyCta } from "@/components/StickyCta";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Renov Reach | Digital Growth for Contractors & Local Service Businesses",
    template: "%s | Renov Reach",
  },
  description: site.description,
  keywords: [
    "local business website design",
    "contractor marketing",
    "local SEO",
    "missed call text back",
    "Google review requests",
    "CRM for contractors",
    "lead generation for service businesses",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: "Renov Reach | Your All-in-One Growth System for More Local Customers",
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Renov Reach | Digital Growth for Local Service Businesses",
    description: site.description,
  },
  robots: { index: true, follow: true },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  email: site.email,
  description: site.description,
  areaServed: "United States",
  serviceType: [
    "Website design and development",
    "Local SEO",
    "SEO content writing",
    "Missed-call text automation",
    "Review request automation",
    "Lead capture forms",
    "CRM and unified inbox",
    "Website maintenance",
  ],
  makesOffer: {
    "@type": "Offer",
    price: site.price,
    priceCurrency: "USD",
    description:
      "All-in-one monthly growth plan including website, local SEO, weekly content, automation, forms and CRM.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <meta name="theme-color" content="#080D0B" />
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-emerald focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#04170e]"
        >
          Skip to content
        </a>
        <BookingProvider>
          <SiteNav />
          <main id="main">{children}</main>
          <SiteFooter />
          <StickyCta />
        </BookingProvider>
      </body>
    </html>
  );
}
