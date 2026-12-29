import type { Metadata } from "next";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import Projects from "@/components/Projects";
import { ContactCTA } from "@/components/PortfolioUI";
import { Card } from "@/components/ui/card";
import { FadeIn } from "@/components/ui/motion";
import SectionLabel from "@/components/ui/SectionLabel";
import { projects } from "@/data/resumeData";
import { caseStudies } from "@/data/caseStudiesData";

const SITE_URL = "https://rajputhawala.vercel.app";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore independent websites, full-stack experiments, and professional team projects by Raj Puthawala.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Selected Work | Raj Puthawala",
    description:
      "Explore independent websites, full-stack experiments, and professional team projects by Raj Puthawala.",
    url: "/projects",
    siteName: "Raj Puthawala",
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Selected Work — Raj Puthawala" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Selected Work | Raj Puthawala",
    description:
      "Explore independent websites, full-stack experiments, and professional team projects by Raj Puthawala.",
    images: ["/opengraph-image"],
  },
};

const liveShipped = projects.filter((p) => p.liveUrl).slice(0, 4);

export default function ProjectsPage() {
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
            name: "Work",
            item: `${SITE_URL}/projects`,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        name: "Selected Work — Raj Puthawala",
        description:
          "Explore independent websites, full-stack experiments, and professional team projects by Raj Puthawala.",
        url: `${SITE_URL}/projects`,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.map((project, index) => {
            const slug =
              caseStudies.find((cs) => cs.id === project.id)?.slug ||
              project.id;
            return {
              "@type": "ListItem",
              position: index + 1,
              name: project.title,
              url: `${SITE_URL}/projects/${slug}`,
            };
          }),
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
      <div className="container py-14 md:py-20">
        <div className="mb-14 grid items-end gap-10 lg:grid-cols-12">
          <FadeIn className="lg:col-span-7">
            <SectionLabel accented>Portfolio Archive</SectionLabel>
            <h1 className="mt-4 font-heading text-5xl font-medium tracking-tight text-foreground sm:text-6xl">
              Work, with <em>purpose.</em>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#55584f]">
              Websites, storefronts, and full-stack applications—a collection of
              independent builds, experiments, and team engineering work.
            </p>
          </FadeIn>

          {/* Compact Live Deployments Widget (inspired by CodeLamda's DEPLOYED.LIVE card) */}
          <FadeIn delay={0.1} className="lg:col-span-5">
            <Card className="overflow-hidden border-border bg-background/90 shadow-sm">
              <div className="flex items-center justify-between border-b border-border bg-card/60 px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e39b86]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#d9c48c]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#9ab59f]" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#273b33]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#2f7d5b]"
                    aria-hidden="true"
                  />
                  Deployed.Live
                </span>
              </div>
              <ul className="divide-y divide-border">
                {liveShipped.map((project) => (
                  <li key={project.id}>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 px-4 py-3 text-sm transition-colors hover:bg-sage/50"
                    >
                      <div className="min-w-0">
                        <span className="block truncate font-medium text-foreground">
                          {project.title}
                        </span>
                        <span className="block truncate font-mono text-[11px] text-[#5c6057]">
                          {project.status || "Live"} · {project.technologies[0]}
                        </span>
                      </div>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0 text-[#5c6057]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between border-t border-border bg-card/40 px-4 py-2 text-[11px] text-[#5c6057]">
                <span>{liveShipped.length} public demos online</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#a33a1d]">
                  Vercel &amp; Render
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </Card>
          </FadeIn>
        </div>

        <Projects />
      </div>
      <ContactCTA />
    </>
  );
}
