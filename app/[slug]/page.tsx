import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPageView } from "@/components/LandingPageView";
import { landingBySlug, landingPages } from "@/lib/landing-pages";
import { site } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return landingPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = landingBySlug.get(slug);
  if (!page) return {};

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      type: "article",
      url: `${site.url}/${page.slug}`,
      title: page.title,
      description: page.description,
      siteName: site.name,
      locale: "en_US",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: page.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: ["/og.png"],
    },
  };
}

export default async function LandingRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = landingBySlug.get(slug);
  if (!page) notFound();

  const isCity = page.kind === "city";
  const url = `${site.url}/${page.slug}`;

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      {
        "@type": "ListItem",
        position: 2,
        name: isCity ? "Local SEO" : "Services",
        item: `${site.url}${isCity ? "/services#local-seo" : "/services"}`,
      },
      { "@type": "ListItem", position: 3, name: page.navLabel, item: url },
    ],
  };

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.navLabel,
    serviceType: page.navLabel,
    description: page.description,
    url,
    provider: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      email: site.email,
    },
    areaServed: isCity
      ? { "@type": "City", name: page.eyebrow }
      : { "@type": "Country", name: "United States" },
    offers: {
      "@type": "Offer",
      price: site.price,
      priceCurrency: "USD",
      url: `${site.url}/pricing`,
      description: "Monthly plan with $0 setup fee, month to month.",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <LandingPageView page={page} />
    </>
  );
}
