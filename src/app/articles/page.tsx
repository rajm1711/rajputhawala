import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/data/articlesData";
import { ContactCTA, PageHeading } from "@/components/PortfolioUI";
const SITE_URL = "https://rajputhawala.vercel.app";

export const metadata: Metadata = {
  title: "Development Notes",
  description:
    "Notes on React, Next.js, APIs, and the decisions that go into building for the web.",
  alternates: { canonical: "/articles" },
  openGraph: {
    title: "Development Notes | Raj Puthawala",
    description:
      "Notes on React, Next.js, APIs, and the decisions that go into building for the web.",
    url: "/articles",
    siteName: "Raj Puthawala",
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Development Notes — Raj Puthawala" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Development Notes | Raj Puthawala",
    description:
      "Notes on React, Next.js, APIs, and the decisions that go into building for the web.",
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
          {
            "@type": "ListItem",
            position: 2,
            name: "Articles",
            item: `${SITE_URL}/articles`,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        name: "Development Notes — Raj Puthawala",
        description:
          "Notes on React, Next.js, APIs, and the decisions that go into building for the web.",
        url: `${SITE_URL}/articles`,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: articles.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.title,
            url: `${SITE_URL}/articles/${item.slug}`,
          })),
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container page-content">
        <PageHeading
          title="Notes from the workbench."
          description="Thoughts on building for the web: the tools, the trade-offs, and the details worth getting right."
        />
        <div className="note-list">
          {articles.map((item) => (
            <Link
              className="note-row"
              href={"/articles/" + item.slug}
              key={item.slug}
            >
              <span>
                {item.category}
                <br />
                {item.readTime}
              </span>
              <div>
                <h2>{item.title}</h2>
                <p>{item.excerpt}</p>
              </div>
              <ArrowUpRight size={24} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
      <ContactCTA />
    </>
  );
}
