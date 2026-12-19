import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import SectionLabel from "@/components/ui/SectionLabel";

interface ShowcaseProject {
  id: string;
  title: string;
  category: string;
  ownership: string;
  description: string;
  technologies: string[];
  image: string;
  caseStudyUrl: string;
  liveUrl?: string;
}

const showcaseProjects: ShowcaseProject[] = [
  {
    id: "swan-ecom",
    title: "Swan & Co",
    category: "E-Commerce Storefront",
    ownership: "Independent Project",
    description:
      "A modern e-commerce storefront designed for effortless product discovery with dynamic catalog browsing, responsive collections, and smooth shopping cart state management.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST API"],
    image: "swan-live.webp",
    caseStudyUrl: "/projects/swan-ecommerce",
    liveUrl: "https://swan-ecom-one.vercel.app",
  },
  {
    id: "forma-studio",
    title: "Forma Studio",
    category: "Creative Studio Website",
    ownership: "Independent Project",
    description:
      "Creative design agency showcase built around expressive typography, responsive project galleries, and considered scroll motion.",
    technologies: ["Next.js", "React", "TypeScript", "Framer Motion"],
    image: "forma-live.webp",
    caseStudyUrl: "/projects/forma-studio",
    liveUrl: "https://forma-studio-alpha.vercel.app",
  },
  {
    id: "edge-iq",
    title: "EdgeIQ",
    category: "Market Intelligence Dashboard",
    ownership: "Personal Project · In Progress",
    description:
      "An ongoing flagship web app bringing live market quote feeds, NLP-assisted news sentiment, and a personal trading journal into one responsive interface.",
    technologies: ["Next.js", "TypeScript", "WebSockets", "Hugging Face NLP"],
    image: "edgeiq-live.webp",
    caseStudyUrl: "/projects/edge-iq",
    liveUrl: "https://edge-rose.vercel.app",
  },
  {
    id: "assemble-teams",
    title: "Assemble Teams",
    category: "Collaboration Platform",
    ownership: "Team Work · Codelamda Technology",
    description:
      "A community collaboration platform featuring Google OAuth, TipTap rich-text authoring, Leaflet event maps, Stripe memberships, and real-time STOMP WebSocket messaging.",
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "WebSockets (STOMP)",
      "Stripe",
      "Redux Toolkit",
    ],
    image: "assemble.jpg",
    caseStudyUrl: "/projects/assemble-teams",
  },
];

export default function SelectedWork() {
  const [featured, second, third, teamFeature] = showcaseProjects;

  return (
    <section
      id="work"
      className="section container"
      aria-labelledby="work-heading"
    >
      <FadeIn className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel number="02" accented>
            Selected Work
          </SectionLabel>
          <h2 id="work-heading" className="mt-4">
            Selected work.
            <br />
            <em>Thoughtfully built.</em>
          </h2>
        </div>
        <div className="max-w-md">
          <p className="text-[15px] leading-relaxed text-[#55584f]">
            A curated mix of independent builds, product experiments, and team
            engineering work—each built for real users and clean maintenance.
          </p>
          <Link
            className="text-link mt-4 inline-flex items-center gap-1.5"
            href="/projects"
          >
            <span>Explore all projects</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </FadeIn>

      <div className="space-y-8">
        {/* Featured Split Showcase — Swan & Co */}
        <FadeIn>
          <Card className="overflow-hidden border-border bg-background/70 p-0">
            <div className="grid items-center gap-0 lg:grid-cols-12">
              <div className="bg-[#e8ddd5] p-5 pb-0 sm:p-7 sm:pb-0 lg:col-span-7">
                <Link
                  href={featured.caseStudyUrl}
                  aria-label={`View ${featured.title} case study`}
                  className="group block overflow-hidden rounded-t-lg border border-b-0 border-black/10 bg-white shadow-sm"
                >
                  <div
                    className="flex items-center gap-1.5 border-b border-black/5 bg-[#faf9f6] px-3 py-2 text-[10px] text-[#5c6057]"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c9cec3]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c9cec3]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c9cec3]" />
                    <span className="ml-2 truncate">{featured.title} — {featured.category}</span>
                  </div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={`/images/projects/${featured.image}`}
                      alt={`${featured.title} e-commerce storefront preview`}
                      fill
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 100vw, 56vw"
                    />
                  </div>
                </Link>
              </div>

              <div className="p-7 sm:p-10 lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent">{featured.category}</Badge>
                  <Badge variant="outline">{featured.ownership}</Badge>
                </div>
                <h3 className="mt-4 text-3xl font-medium tracking-tight text-foreground">
                  <Link
                    href={featured.caseStudyUrl}
                    className="transition-colors hover:text-[#a33a1d]"
                  >
                    {featured.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#55584f]">
                  {featured.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {featured.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="font-normal">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Button asChild size="sm">
                    <Link href={featured.caseStudyUrl}>
                      <span>Case study</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                  {featured.liveUrl && (
                    <Button asChild size="sm" variant="outline">
                      <a
                        href={featured.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>Live site</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </FadeIn>

        {/* Paired Editorial Cards — Forma Studio & EdgeIQ */}
        <StaggerGroup className="grid gap-8 md:grid-cols-2">
          {[second, third].map((project) => (
            <StaggerItem key={project.id}>
              <Card className="flex h-full flex-col overflow-hidden border-border bg-background/70 p-0">
                <div
                  className={`p-5 pb-0 sm:p-6 sm:pb-0 ${
                    project.id === "forma-studio" ? "bg-[#e7ded4]" : "bg-[#dfe5ea]"
                  }`}
                >
                  <Link
                    href={project.caseStudyUrl}
                    aria-label={`View ${project.title} case study`}
                    className="group block overflow-hidden rounded-t-lg border border-b-0 border-black/10 bg-white shadow-sm"
                  >
                    <div
                      className="flex items-center gap-1.5 border-b border-black/5 bg-[#faf9f6] px-3 py-2 text-[10px] text-[#5c6057]"
                      aria-hidden="true"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#c9cec3]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#c9cec3]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#c9cec3]" />
                      <span className="ml-2 truncate">{project.title}</span>
                    </div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={`/images/projects/${project.image}`}
                        alt={`${project.title} interface preview`}
                        fill
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        sizes="(max-width: 768px) 100vw, 48vw"
                      />
                    </div>
                  </Link>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">{project.category}</Badge>
                    <Badge variant="outline">{project.ownership}</Badge>
                  </div>
                  <h3 className="mt-4 text-2xl font-medium tracking-tight text-foreground">
                    <Link
                      href={project.caseStudyUrl}
                      className="transition-colors hover:text-[#a33a1d]"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#55584f]">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="font-normal">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border pt-4">
                    <Link
                      href={project.caseStudyUrl}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-[#a33a1d]"
                    >
                      <span>Explore project</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-[#5c6057] transition-colors hover:text-foreground"
                      >
                        <span>Live demo</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Distinct Forest-Green Feature — Assemble Teams (Team Work) */}
        <FadeIn>
          <Card className="overflow-hidden border-forest bg-forest p-6 text-[#e9ede4] sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="overflow-hidden rounded-lg border border-white/15 bg-white/5 lg:col-span-6">
                <div
                  className="flex items-center gap-1.5 border-b border-white/10 bg-[#1e2e28] px-3 py-2 text-[10px] text-[#d2d8ce]"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4e6359]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4e6359]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4e6359]" />
                  <span className="ml-2 truncate">{teamFeature.title} — Community Platform</span>
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={`/images/projects/${teamFeature.image}`}
                    alt="Assemble Teams collaboration platform preview"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="darkAccent">{teamFeature.category}</Badge>
                  <Badge variant="dark">{teamFeature.ownership}</Badge>
                </div>
                <h3 className="mt-4 text-3xl font-medium tracking-tight text-white">
                  <Link
                    href={teamFeature.caseStudyUrl}
                    className="transition-colors hover:text-[#f3a88c]"
                  >
                    {teamFeature.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#d2d8ce]">
                  {teamFeature.description}
                </p>
                <div className="mt-5 rounded-lg border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-[#d2d8ce]">
                  <strong className="text-white">Team Attribution:</strong>{" "}
                  Built collaboratively at Codelamda Technology. Contributed to
                  frontend architecture, authentication flows, Leaflet event
                  maps, and real-time STOMP WebSocket messaging.
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {teamFeature.technologies.map((tech) => (
                    <Badge key={tech} variant="dark" className="font-normal">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="mt-7">
                  <Button
                    asChild
                    size="sm"
                    className="bg-[#f7f6f2] text-[#242820] hover:bg-white"
                  >
                    <Link href={teamFeature.caseStudyUrl}>
                      <span>Read project details</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
}
