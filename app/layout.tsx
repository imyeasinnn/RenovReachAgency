import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ScrollManager } from "@/components/ScrollManager";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { CalEmbed } from "@/components/booking/CalEmbed";
import { site } from "@/lib/content";

/**
 * Fonts are downloaded at build time and served from this site.
 * No request goes to fonts.googleapis.com, so nothing blocks the first paint.
 * next/font also adds a matched fallback to stop the layout shift.
 */
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Renov Reach | Websites, Local SEO and Lead Follow-Up for Contractors",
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

  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: "Renov Reach | Websites, Local SEO and Lead Follow-Up for Contractors",
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Renov Reach | Digital Growth for Local Service Businesses",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  applicationName: site.name,
  category: "Marketing",
  formatDetection: { telephone: false },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  inLanguage: "en-US",
  publisher: { "@id": `${site.url}/#organization` },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  email: site.email,
  logo: `${site.url}/logo-mark.png`,
  image: `${site.url}/og.png`,
  description: site.description,
  priceRange: "$297 per month, $0 setup fee",
  areaServed: { "@type": "Country", name: "United States" },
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
    url: `${site.url}/pricing`,
    availability: "https://schema.org/InStock",
    description:
      "All-in-one monthly growth plan including website, local SEO, weekly content, automation, forms and CRM.",
  },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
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
        <CalEmbed />
        <ScrollManager />
        <SiteNav />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
