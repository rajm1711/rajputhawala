import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/resumeData";
import { caseStudies } from "@/data/caseStudiesData";
import { projectPresentation } from "@/data/portfolio";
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
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { project } = findProject(slug);
  return {
    title: project ? project.title + " | Raj Puthawala" : "Project not found",
    description: project ? projectPresentation[project.id]?.summary : undefined,
    alternates: { canonical: "/projects/" + slug },
  };
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const { cs, project } = findProject(slug);
  if (!project) notFound();
  const presentation = projectPresentation[project.id];
  const realRepo =
    project.githubUrl && project.githubUrl !== "https://github.com/rajm1711";
  return (
    <>
      <article className="container page-content">
        <Link href="/projects" className="text-link back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          All work
        </Link>
        <header className="project-detail-header">
          <h1>{project.title}</h1>
          <p>{presentation.summary}</p>
          <div className="detail-meta">
            <span>{presentation.kind}</span>
            <span>{presentation.focus}</span>
          </div>
          <div className="detail-actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="button"
              >
                Open live demo <ArrowUpRight size={17} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
            {realRepo && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="button button-secondary"
              >
                View source <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
          </div>
        </header>
        {presentation.image && (
          <Image
            className="detail-image"
            src={"/images/projects/" + presentation.image}
            alt={project.title + " public demo screenshot"}
            width={1440}
            height={1000}
            priority
            sizes="(max-width:700px) 100vw, 90vw"
          />
        )}
        <div className="detail-sections">
          <aside className="detail-aside">
            <h2>Project context</h2>
            <p>
              {project.type === "office"
                ? "Professional team project at Codelamda Technology. Contributions below describe my development work within that team."
                : project.type === "personal"
                  ? "An ongoing personal project. The public demo shows the current state of the work."
                  : "An independent portfolio project, presented as an example of my development work."}
            </p>
            <h2>Technology</h2>
            <div className="project-tags">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </aside>
          <div className="detail-body">
            <section>
              <h2>What it’s built for</h2>
              <p>{cs?.problem || presentation.summary}</p>
            </section>
            <section>
              <h2>
                {project.type === "personal"
                  ? "What I’m building"
                  : "My contribution"}
              </h2>
              <ul>
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            {cs && (
              <>
                <section>
                  <h2>Inside the build</h2>
                  <p>{cs.architecture.frontend}</p>
                  <p>{cs.architecture.backend}</p>
                </section>
                <section>
                  <h2>The development challenges</h2>
                  <ul>
                    {cs.challenges.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              </>
            )}
            <section>
              <h2>Have a similar challenge?</h2>
              <p>
                If you’re planning something along these lines, I’d be happy to
                talk through the requirements and where I can help.
              </p>
              <Link className="text-link" href="/contact">
                Let’s discuss your project{" "}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </section>
          </div>
        </div>
      </article>
      <ContactCTA />
    </>
  );
}
