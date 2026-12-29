import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

const SITE_URL = "https://rajputhawala.vercel.app";
const title = "Full-Stack Web Application Development";
const description =
  "Custom SaaS interfaces, dashboards, CRM tools, APIs, and full-stack web applications built with React, Next.js, Node.js, MongoDB, and PostgreSQL.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/mern-development" },
  openGraph: {
    title: `${title} | Raj Puthawala`,
    description,
    url: "/services/mern-development",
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
            item: `${SITE_URL}/services/mern-development`,
          },
        ],
      },
      {
        "@type": "Service",
        name: title,
        description,
        provider: { "@id": `${SITE_URL}/#person` },
        areaServed: "Worldwide",
        url: `${SITE_URL}/services/mern-development`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicePage slug="mern-development" />
    </>
  );
}
