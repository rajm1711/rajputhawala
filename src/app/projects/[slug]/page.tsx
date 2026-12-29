import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  ExternalLink,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { projects } from "@/data/resumeData";
import { caseStudies } from "@/data/caseStudiesData";
import { projectPresentation } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import SectionLabel from "@/components/ui/SectionLabel";
import { ContactCTA } from "@/components/PortfolioUI";

type Props = { params: Promise<{ slug: string }> };

function findProject(slug: string) {
  const cs = caseStudies.find((item) => item.slug === slug);
  return { cs, project: projects.find((item) => item.id === (cs?.id || slug)) };
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: caseStudies.find((cs) => cs.id === project.id)?.slug || project.id,
  }));
}

const SITE_URL = "https://rajputhawala.vercel.app";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { project } = findProject(slug);
  const title = project ? project.title : "Project not found";
  const description = project
    ? projectPresentation[project.id]?.summary || project.description
    : undefined;
  const image = project ? projectPresentation[project.id]?.image : undefined;
  const ogImages = image
    ? [
        {
          url: `/images/projects/${image}`,
          width: 1440,
          height: 1000,
          alt: `${title} preview`,
        },
      ]
    : [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }];

  return {
    title,
    description,
    alternates: { canonical: "/projects/" + slug },
    openGraph: {
      title: `${title} | Raj Puthawala`,
      description,
      url: `/projects/${slug}`,
      type: "article",
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Raj Puthawala`,
      description,
      images: ogImages.map((img) => img.url),
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const { cs, project } = findProject(slug);
  if (!project) notFound();

  const presentation = projectPresentation[project.id];
  const realRepo =
    project.githubUrl && project.githubUrl !== "https://github.com/rajm1711";

  const relatedProjects = projects
    .filter((item) => item.id !== project.id)
    .slice(0, 3);

  const archLayers = cs
    ? [
        {
          label: "Frontend",
          icon: Code2,
          value: cs.architecture.frontend,
        },
        {
          label: "Backend & API",
          icon: Server,
          value: cs.architecture.backend,
        },
        {
          label: "Database",
          icon: Database,
          value: cs.architecture.database,
        },
        {
          label: "Auth & Access",
          icon: Lock,
          value: cs.architecture.authentication,
        },
      ]
    : [];

  const projectJsonLd = {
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
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `${SITE_URL}/projects/${slug}`,
          },
        ],
      },
      {
        "@type": "CreativeWork",
        name: project.title,
        headline: cs?.fullTitle || `${project.title} — ${project.tagline}`,
        description: cs?.overview || presentation?.summary || project.description,
        url: `${SITE_URL}/projects/${slug}`,
        author: { "@id": `${SITE_URL}/#person` },
        creator: { "@id": `${SITE_URL}/#person` },
        keywords: project.technologies.join(", "),
        ...(presentation?.image
          ? { image: `${SITE_URL}/images/projects/${presentation.image}` }
          : {}),
        ...(project.liveUrl ? { sameAs: [project.liveUrl] } : {}),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <article className="container py-10 md:py-16">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#5c6057]"
        >
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link
            href="/projects"
            className="transition-colors hover:text-foreground"
          >
            Work
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-foreground">{project.title}</span>
        </nav>

        {/* Split Hero (Jetson-inspired structure in our warm editorial theme) */}
        <FadeIn className="grid items-center gap-10 lg:grid-cols-12">
          <div className={presentation?.image ? "lg:col-span-6" : "lg:col-span-9"}>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Badge variant="accent">
                {presentation?.focus || project.category}
              </Badge>
              <Badge variant="outline">
                {presentation?.kind || project.status || "Project"}
              </Badge>
            </div>

            <h1 className="font-heading text-4xl font-medium tracking-tight text-foreground sm:text-5xl lg:text-[56px]">
              {project.title}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#55584f] sm:text-lg">
              {cs?.overview || presentation?.summary || project.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <Button asChild size="default" variant="default">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Open live demo</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
              )}
              {realRepo && (
                <Button asChild size="default" variant="outline">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>View source</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              )}
              <Button asChild size="default" variant="ghost">
                <Link href="/projects">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>All projects</span>
                </Link>
              </Button>
            </div>
          </div>

          {presentation?.image && (
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-border bg-sage/60 p-4 pb-0 sm:p-6 sm:pb-0">
                <div className="overflow-hidden rounded-t-xl border border-b-0 border-black/10 bg-white shadow-md">
                  <div
                    className="flex items-center gap-1.5 border-b border-black/5 bg-[#faf9f6] px-3.5 py-2.5 text-[11px] text-[#5c6057]"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#c9cec3]" />
                    <span className="h-2 w-2 rounded-full bg-[#c9cec3]" />
                    <span className="h-2 w-2 rounded-full bg-[#c9cec3]" />
                    <span className="ml-2 truncate">
                      {project.title} — {project.status || "Preview"}
                    </span>
                  </div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={"/images/projects/" + presentation.image}
                      alt={project.title + " public demo screenshot"}
                      fill
                      priority
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </FadeIn>

        {/* 4-Column Quick Metadata Strip */}
        <FadeIn delay={0.08} className="mt-12">
          <div className="grid gap-4 rounded-2xl border border-border bg-card/60 p-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[#5c6057]">
                Role / Ownership
              </span>
              <span className="mt-1.5 block text-sm font-medium text-foreground">
                {cs?.role || presentation?.kind || "Independent Developer"}
              </span>
            </div>
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[#5c6057]">
                Focus
              </span>
              <span className="mt-1.5 block text-sm font-medium text-foreground">
                {presentation?.focus || project.category}
              </span>
            </div>
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[#5c6057]">
                Status
              </span>
              <span className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                <span
                  className="h-2 w-2 rounded-full bg-[#2f7d5b]"
                  aria-hidden="true"
                />
                {project.status || "Completed"}
              </span>
            </div>
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[#5c6057]">
                Core Stack
              </span>
              <span className="mt-1.5 block text-sm font-medium text-foreground">
                {project.technologies.slice(0, 3).join(" · ")}
              </span>
            </div>
          </div>
        </FadeIn>

        {/* Team / Context Notice */}
        <FadeIn delay={0.1} className="mt-14 grid gap-6 lg:grid-cols-2">
          <Card className="border-border bg-background/80 p-7 sm:p-8">
            <SectionLabel number="01" accented>
              The Challenge
            </SectionLabel>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-foreground">
              What it set out to solve
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#55584f]">
              {cs?.problem || presentation?.summary || project.description}
            </p>
          </Card>

          <Card className="border-forest/20 bg-sage/70 p-7 sm:p-8">
            <SectionLabel number="02" accented>
              The Approach
            </SectionLabel>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-foreground">
              How it was built
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#43483e]">
              {cs?.solution || project.description}
            </p>
          </Card>
        </FadeIn>

        {/* Key Contributions & Features */}
        <section className="mt-16">
          <FadeIn>
            <SectionLabel number="03" accented>
              {project.type === "personal" ? "In Progress" : "Deliverables"}
            </SectionLabel>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground">
              {project.type === "personal"
                ? "What I’m building"
                : project.type === "office"
                  ? "My contribution within the team"
                  : "What was shipped"}
            </h2>
          </FadeIn>

          <StaggerGroup className="mt-8 grid gap-4 sm:grid-cols-2">
            {(cs?.features || project.highlights).map((item) => (
              <StaggerItem key={item}>
                <Card className="flex h-full items-start gap-3.5 border-border bg-background/80 p-5">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#a33a1d]"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-foreground">
                    {item}
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* Engineering Challenges & Architecture (from caseStudiesData) */}
        {cs && (
          <>
            <Separator className="my-16" />

            <section>
              <FadeIn>
                <SectionLabel number="04" accented>
                  Technical Architecture
                </SectionLabel>
                <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground">
                  Inside the stack
                </h2>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#55584f]">
                  A layer-by-layer look at how the frontend, APIs, storage, and
                  authentication fit together.
                </p>
              </FadeIn>

              <StaggerGroup className="mt-8 grid gap-5 sm:grid-cols-2">
                {archLayers.map((layer) => {
                  const Icon = layer.icon;
                  return (
                    <StaggerItem key={layer.label}>
                      <Card className="h-full border-border bg-card/50 p-6">
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-[#a33a1d]"
                            aria-hidden="true"
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <h3 className="font-heading text-lg font-medium text-foreground">
                            {layer.label}
                          </h3>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[#55584f]">
                          {layer.value}
                        </p>
                      </Card>
                    </StaggerItem>
                  );
                })}
              </StaggerGroup>

              {/* Performance & Deployment Notes */}
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Card className="border-border bg-background/80 p-6">
                  <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#a33a1d]">
                    <Zap className="h-4 w-4" aria-hidden="true" />
                    Performance Approach
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#55584f]">
                    {cs.performance}
                  </p>
                </Card>
                <Card className="border-border bg-background/80 p-6">
                  <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#273b33]">
                    <Cloud className="h-4 w-4" aria-hidden="true" />
                    Deployment Setup
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#55584f]">
                    {cs.deployment}
                  </p>
                </Card>
              </div>
            </section>

            {/* Engineering Challenges (Numbered Cards) */}
            <section className="mt-16">
              <FadeIn>
                <SectionLabel number="05" accented>
                  Problem Solving
                </SectionLabel>
                <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground">
                  Key engineering challenges
                </h2>
              </FadeIn>

              <StaggerGroup className="mt-8 grid gap-4 md:grid-cols-3">
                {cs.challenges.map((challenge, i) => (
                  <StaggerItem key={challenge}>
                    <Card className="h-full border-border bg-background/80 p-6">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-sage font-mono text-xs font-semibold text-[#a33a1d]">
                        0{i + 1}
                      </span>
                      <p className="mt-4 text-sm leading-relaxed text-[#4f534a]">
                        {challenge}
                      </p>
                    </Card>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </section>
          </>
        )}

        {/* Technologies */}
        <FadeIn className="mt-16 rounded-2xl border border-border bg-sage/50 p-7 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Layers className="h-4 w-4 text-[#a33a1d]" aria-hidden="true" />
              <h2 className="font-heading text-xl font-medium text-foreground">
                Technologies used
              </h2>
            </div>
            <span className="font-mono text-xs text-[#5c6057]">
              {project.technologies.length} tools
            </span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="bg-background/80 px-3.5 py-1.5 text-xs text-foreground"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </FadeIn>

        {/* Context Callout */}
        <FadeIn className="mt-8">
          <Card className="flex flex-col justify-between gap-4 border-border bg-card/60 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              {project.type === "office" ? (
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#273b33]"
                  aria-hidden="true"
                />
              ) : (
                <Sparkles
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#a33a1d]"
                  aria-hidden="true"
                />
              )}
              <p className="text-sm leading-relaxed text-[#55584f]">
                {project.type === "office"
                  ? "Professional team project built at Codelamda Technology. Listed contributions describe my specific frontend and integration work within that team."
                  : project.type === "personal"
                    ? "An ongoing personal engineering project. The live demo reflects its current stage of active development."
                    : "An independent project built and deployed to demonstrate real-world implementation craft."}
              </p>
            </div>
            <Button asChild size="sm" variant="accent" className="shrink-0">
              <Link href="/contact">
                <span>Build something similar</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </Card>
        </FadeIn>

        {/* More Projects */}
        <section className="mt-20">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <SectionLabel accented>Keep Exploring</SectionLabel>
              <h2 className="mt-2 text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                More selected work
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-link inline-flex items-center gap-1.5 text-sm"
            >
              <span>View all</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {relatedProjects.map((item) => {
              const itemCs = caseStudies.find((c) => c.id === item.id);
              const itemPres = projectPresentation[item.id];
              const itemHref = `/projects/${itemCs?.slug || item.id}`;
              return (
                <Link key={item.id} href={itemHref} className="group block">
                  <Card className="flex h-full flex-col justify-between border-border bg-background/80 p-6 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-accent/40">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#a33a1d]">
                          {itemPres?.focus || item.category}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-[#5c6057] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#a33a1d]"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-3 font-heading text-xl font-medium text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#55584f]">
                        {itemPres?.summary || item.tagline}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.technologies.slice(0, 3).map((t) => (
                        <Badge
                          key={t}
                          variant="secondary"
                          className="font-normal text-[11px]"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      </article>

      <ContactCTA />
    </>
  );
}
