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
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = longFormCaseStudies.find((cs) => cs.slug === slug);
  return {
    title: item ? item.title + " | Raj Puthawala" : "Case study not found",
    description: item?.tagline,
    alternates: { canonical: "/case-studies/" + slug },
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const item = longFormCaseStudies.find((cs) => cs.slug === slug);
  if (!item) notFound();
  return (
    <>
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
