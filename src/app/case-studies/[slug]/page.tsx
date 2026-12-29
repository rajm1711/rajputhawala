import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { longFormCaseStudies } from "@/data/longFormCaseStudiesData";
import { ContactCTA } from "@/components/PortfolioUI";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return longFormCaseStudies.map((item) => ({ slug: item.slug }));
}
const SITE_URL = "https://rajputhawala.vercel.app";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = longFormCaseStudies.find((cs) => cs.slug === slug);
  const title = item ? item.title : "Case study not found";
  const description = item?.tagline;

  return {
    title,
    description,
    alternates: { canonical: "/case-studies/" + slug },
    openGraph: {
      title: `${title} | Raj Puthawala`,
      description,
      url: `/case-studies/${slug}`,
      siteName: "Raj Puthawala",
      locale: "en_US",
      type: "article",
      publishedTime: item?.publishDate,
      authors: item ? [item.author] : undefined,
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
  const item = longFormCaseStudies.find((cs) => cs.slug === slug);
  if (!item) notFound();
  const csJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Case Studies",
            item: `${SITE_URL}/case-studies`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: item.title,
            item: `${SITE_URL}/case-studies/${item.slug}`,
          },
        ],
      },
      {
        "@type": "TechArticle",
        headline: item.fullTitle,
        description: item.overview,
        datePublished: item.publishDate,
        author: { "@type": "Person", name: item.author, url: SITE_URL },
        url: `${SITE_URL}/case-studies/${item.slug}`,
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(csJsonLd) }}
      />
      <div className="container">
        <article className="article-wrap">
          <Link className="text-link back-link" href="/case-studies">
            <ArrowLeft size={16} aria-hidden="true" />
            All case studies
          </Link>
          <header className="page-heading">
            <h1>{item.fullTitle}</h1>
            <p>{item.overview}</p>
            <div className="detail-meta">
              <span>{item.author}</span>
              <span>{item.readTime}</span>
              <span>{item.publishDate}</span>
            </div>
          </header>
          <div className="article-body">
            <h2>The problem</h2>
            <p>{item.problem}</p>
            <h2>The approach</h2>
            <p>{item.solution}</p>
            <h2>Architecture</h2>
            {Object.entries(item.architecture).map(([key, value]) => (
              <section key={key}>
                <h3>{key.charAt(0).toUpperCase() + key.slice(1)}</h3>
                <p>{value}</p>
              </section>
            ))}
            <h2>Key decisions</h2>
            <ul>
              {item.keyDecisions.map((value) => (
                <li key={value}>{value}</li>
              ))}
            </ul>
            <h2>Working through the challenges</h2>
            <ul>
              {item.challenges.map((value) => (
                <li key={value}>{value}</li>
              ))}
            </ul>
            <h2>What the application supports</h2>
            <ul>
              {item.features.map((value) => (
                <li key={value}>{value}</li>
              ))}
            </ul>
          </div>
          <div className="project-tags">
            {item.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </article>
      </div>
      <ContactCTA />
    </>
  );
}
