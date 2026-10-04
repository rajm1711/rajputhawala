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
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = articles.find((article) => article.slug === slug);
  return {
    title: item ? item.title + " | Raj Puthawala" : "Article not found",
    description: item?.excerpt,
    alternates: { canonical: "/articles/" + slug },
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const item = articles.find((article) => article.slug === slug);
  if (!item) notFound();
  return (
    <>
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
