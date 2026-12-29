import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { articles } from "@/data/articlesData";
import ArticleBody from "@/components/ArticleBody";
import { ContactCTA } from "@/components/PortfolioUI";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return articles.map((item) => ({ slug: item.slug }));
}
const SITE_URL = "https://rajputhawala.vercel.app";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = articles.find((article) => article.slug === slug);
  const title = item ? item.title : "Article not found";
  const description = item?.excerpt;

  return {
    title,
    description,
    alternates: { canonical: "/articles/" + slug },
    openGraph: {
      title: `${title} | Raj Puthawala`,
      description,
      url: `/articles/${slug}`,
      siteName: "Raj Puthawala",
      locale: "en_US",
      type: "article",
      publishedTime: item?.publishDate,
      authors: item ? [item.author] : undefined,
      tags: item?.tags,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Raj Puthawala`,
      description,
      images: ["/opengraph-image"],
    },
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const item = articles.find((article) => article.slug === slug);
  if (!item) notFound();
  const articleJsonLd = {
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
          {
            "@type": "ListItem",
            position: 3,
            name: item.title,
            item: `${SITE_URL}/articles/${item.slug}`,
          },
        ],
      },
      {
        "@type": "TechArticle",
        headline: item.title,
        description: item.excerpt,
        datePublished: item.publishDate,
        author: { "@type": "Person", name: item.author, url: SITE_URL },
        publisher: { "@type": "Person", name: "Raj Puthawala", url: SITE_URL },
        url: `${SITE_URL}/articles/${item.slug}`,
        keywords: item.tags.join(", "),
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <div className="container">
        <article className="article-wrap">
          <Link className="text-link back-link" href="/articles">
            <ArrowLeft size={16} aria-hidden="true" />
            All notes
          </Link>
          <header className="page-heading">
            <h1>{item.title}</h1>
            <p>{item.excerpt}</p>
            <div className="detail-meta">
              <span>{item.author}</span>
              <span>{item.readTime}</span>
              <span>{item.publishDate}</span>
            </div>
          </header>
          <ArticleBody content={item.content} />
          <div className="project-tags">
            {item.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </article>
      </div>
      <ContactCTA />
    </>
  );
}
