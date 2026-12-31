import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  experiences,
  education,
  certifications,
  skillCategories,
  personalDetails,
} from "@/data/resumeData";
import { ContactCTA } from "@/components/PortfolioUI";
import PrintResume from "@/components/PrintResume";
export const metadata: Metadata = {
  title: "About & Experience",
  description:
    "Meet Raj Puthawala, a freelance full-stack developer in Surat. Explore professional experience, technical skills, education, and hiring information.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About & Experience | Raj Puthawala",
    description:
      "Meet Raj Puthawala, a freelance full-stack developer in Surat. Explore professional experience, technical skills, education, and hiring information.",
    url: "/about",
    siteName: "Raj Puthawala",
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Raj Puthawala — About & Experience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About & Experience | Raj Puthawala",
    description:
      "Meet Raj Puthawala, a freelance full-stack developer in Surat. Explore professional experience, technical skills, education, and hiring information.",
    images: ["/opengraph-image"],
  },
};
export default function AboutPage() {
  return (
    <>
      <div className="container page-content">
        <div className="resume-print-heading">
          <h1>Raj Puthawala</h1>
          <p>Full-Stack Developer · React, Next.js & Node.js</p>
          <p>
            {personalDetails.email} · {personalDetails.phone} · Surat, India
          </p>
          <p>{personalDetails.github} · rajputhawala.vercel.app</p>
        </div>
        <div className="about-lead">
          <div className="page-heading">
            <h1>
              A developer who cares
              <br />
              <em>how it all comes together.</em>
            </h1>
            <p>
              I’m Raj Puthawala, a full-stack developer based in Surat, India. I
              build with React, Next.js, and Node.js, with a particular interest
              in interfaces that make complex things feel straightforward.
            </p>
            <p>
              I’m focused on freelance projects and open to the right developer
              role. Whether we’re working on your website or joining forces on a
              product team, I like to be close to the problem and hands-on with
              the solution.
            </p>
            <div className="detail-actions">
              <Link className="button" href="/contact">
                Let’s work together{" "}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <PrintResume />
            </div>
          </div>
          <figure className="overflow-hidden rounded-2xl border border-border bg-background/80 p-3 shadow-sm">
            <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-sage">
              <Image
                src="/images/raj-puthawala.jpg"
                alt="Raj Puthawala — Freelance Full-Stack Developer"
                fill
                priority
                className="object-cover object-[58%_58%]"
                sizes="(max-width: 900px) 92vw, 38vw"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-2 px-2 pb-1 pt-3 text-xs text-[#5c6057]">
              <span className="font-medium text-foreground">Raj Puthawala</span>
              <span className="font-mono text-[11px]">Surat, India</span>
            </figcaption>
          </figure>
        </div>
        <section id="experience" className="experience-layout">
          <h2>
            Professional
            <br />
            <em>experience.</em>
          </h2>
          <div>
            {experiences.map((item) => (
              <article className="experience-item" key={item.company}>
                <h3>{item.role}</h3>
                <div className="detail-meta">
                  <span>{item.company}</span>
                  <span>{item.period}</span>
                </div>
                <p>
                  Working on web applications with React, Next.js, and
                  TypeScript, including collaboration platforms and business
                  dashboards.
                </p>
                <ul>
                  {item.highlights.slice(0, 8).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <p>
                  Selected team projects:{" "}
                  <Link className="text-link" href="/projects/assemble-teams">
                    Assemble Teams <ArrowUpRight size={15} />
                  </Link>{" "}
                  and{" "}
                  <Link className="text-link" href="/projects/inbuildify">
                    Inbuildify <ArrowUpRight size={15} />
                  </Link>
                  .
                </p>
              </article>
            ))}
          </div>
        </section>
        <section className="experience-layout">
          <h2>
            The tools
            <br />
            <em>behind the work.</em>
          </h2>
          <div className="skill-list">
            {skillCategories.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.skills.map((skill) => skill.name).join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="experience-layout">
          <h2>
            Education
            <br />
            <em>& learning.</em>
          </h2>
          <div>
            {[...certifications, ...education].map((item) => (
              <article className="education-entry" key={item.institution}>
                <h3>{item.degree}</h3>
                <p>
                  {item.institution}
                  <br />
                  {item.period}
                  {item.details && (
                    <>
                      <br />
                      {item.details}
                    </>
                  )}
                </p>
              </article>
            ))}
          </div>
        </section>
        <section className="experience-layout hiring-section">
          <h2>For hiring teams.</h2>
          <div>
            <p>
              I’m open to discussing frontend and full-stack developer
              opportunities. My project pages explain the work, and the details
              above cover my experience and technical background.
            </p>
            <div className="detail-actions">
              <Link className="button" href="/contact">
                Discuss a role <ArrowUpRight size={17} />
              </Link>
              <PrintResume />
              <a
                className="text-link"
                href={personalDetails.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <ArrowUpRight size={17} />
              </a>
            </div>
            <a className="text-link" href={`mailto:${personalDetails.email}`}>
              {personalDetails.email}
            </a>
          </div>
        </section>
      </div>
      <ContactCTA />
    </>
  );
}
