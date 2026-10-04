import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Project, projects } from "@/data/resumeData";
import { caseStudies } from "@/data/caseStudiesData";
import { projectPresentation, services } from "@/data/portfolio";
export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const presentation = projectPresentation[project.id];
  const cs = caseStudies.find((item) => item.id === project.id);
  const href = `/projects/${cs?.slug || project.id}`;
  return (
    <article className="project-card">
      <Link
        href={href}
        className={`project-image project-${project.id}`}
        aria-label={`Explore ${project.title}`}
      >
        {presentation?.image ? (
          <div className="project-browser">
            <div className="browser-chrome" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>{project.title}</span>
            </div>
            <Image
              src={`/images/projects/${presentation.image}`}
              alt={`${project.title} website preview`}
              width={1440}
              height={1000}
              sizes="(max-width: 700px) 100vw, 50vw"
              priority={priority}
            />
          </div>
        ) : (
          <div className="project-type-cover">
            <span>{presentation?.focus}</span>
            <strong>{project.title}</strong>
            <ArrowUpRight size={38} strokeWidth={1.2} aria-hidden="true" />
          </div>
        )}
      </Link>
      <div className="project-meta">
        <span>{presentation?.focus}</span>
        <span>{presentation?.kind}</span>
      </div>
      <Link href={href} className="project-title">
        <h3>{project.title}</h3>
        <ArrowUpRight aria-hidden="true" />
      </Link>
      <p>{presentation?.summary || project.description}</p>
      <div className="project-tags">
        {project.technologies.slice(0, 3).map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
    </article>
  );
}
export function SelectedWork() {
  return (
    <section id="work" className="section container">
      <div className="section-heading">
        <div>
          <h2>
            Less talk.
            <br />
            <em>More work.</em>
          </h2>
          <p>
            A few things I’ve brought to the browser.
            <br />
            Independent builds, experiments, and professional work.
          </p>
        </div>
        <Link className="text-link" href="/projects">
          Explore all projects <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <div className="project-grid">
        {["swan-ecom", "forma-studio", "edge-iq", "assemble-teams"].map(
          (id) => (
            <ProjectCard
              key={id}
              project={projects.find((p) => p.id === id)!}
            />
          ),
        )}
      </div>
    </section>
  );
}
export function ServicesSection({ full = false }: { full?: boolean }) {
  return (
    <section
      id="services"
      className={`section services-section ${full ? "services-full" : ""}`}
    >
      <div className="container split-section">
        <div className="section-intro">
          <h2>
            A good idea deserves
            <br />
            <em>a great build.</em>
          </h2>
          <p>
            From a first website to a custom application, I help turn the thing
            you have in mind into something people can use.
          </p>
          <Link className="text-link" href="/contact">
            Find the right approach{" "}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <details key={service.slug} open={full || undefined}>
              <summary>
                {service.short}
                <Plus size={22} strokeWidth={1.5} aria-hidden="true" />
              </summary>
              <div className="service-content">
                <p>{service.description}</p>
                <ul>
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link className="text-link" href={`/services/${service.slug}`}>
                  Explore this service{" "}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Process() {
  return (
    <section className="section container">
      <div className="section-heading">
        <h2>
          One developer.
          <br />
          <em>A clear way forward.</em>
        </h2>
        <p>
          You work directly with the person writing the code.
          <br />
          Here’s how I approach a project.
        </p>
      </div>
      <ol className="process-list">
        {[
          {
            title: "Start with the right questions",
            text: "We discuss your goals, your users, and what the project needs to do. Then we agree on the scope, deliverables, and timeline.",
          },
          {
            title: "Build, share, refine",
            text: "I develop in stages and share progress for your feedback. You can see the work taking shape before launch.",
          },
          {
            title: "Launch with a proper handover",
            text: "We check the important flows, prepare deployment, and hand over the code and setup notes. Ongoing work can be scoped together.",
          },
        ].map((step, i) => (
          <li key={step.title}>
            <span className="step-number">0{i + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
export function ContactCTA() {
  return (
    <section className="contact-cta">
      <div className="container">
        <p>Have something in mind?</p>
        <div>
          <h2>
            Let’s make it
            <br />
            <em>happen.</em>
          </h2>
          <Link
            className="cta-circle"
            href="/contact"
            aria-label="Discuss your project"
          >
            <ArrowUpRight size={44} strokeWidth={1.3} />
          </Link>
        </div>
        <div className="cta-bottom">
          <span>
            A new website, a product idea, or a better version of what you have.
          </span>
          <Link href="/contact" className="text-link">
            Tell me about it <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
export function PageHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="page-heading">
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}
