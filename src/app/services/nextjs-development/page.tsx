import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

const SITE_URL = "https://rajputhawala.vercel.app";
const title = "Freelance Next.js & Website Development";
const description =
  "Responsive business websites, landing pages, redesigns, and React frontends built with Next.js and TypeScript. Work directly with Raj Puthawala.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/nextjs-development" },
  openGraph: {
    title: `${title} | Raj Puthawala`,
    description,
    url: "/services/nextjs-development",
    siteName: "Raj Puthawala",
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Raj Puthawala`,
    description,
    images: ["/opengraph-image"],
  },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
          {
            "@type": "ListItem",
            position: 3,
            name: title,
            item: `${SITE_URL}/services/nextjs-development`,
          },
        ],
      },
      {
        "@type": "Service",
        name: title,
        description,
        provider: { "@id": `${SITE_URL}/#person` },
        areaServed: "Worldwide",
        url: `${SITE_URL}/services/nextjs-development`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicePage slug="nextjs-development" />
    </>
  );
}
