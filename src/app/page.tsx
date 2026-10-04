import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/Hero";
import {
  ContactCTA,
  Process,
  SelectedWork,
  ServicesSection,
} from "@/components/PortfolioUI";
export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <ServicesSection />
      <Process />
      <section className="section about-home">
        <div className="container about-home-grid">
          <div className="about-monogram" aria-hidden="true">
            r<span>p.</span>
            <small>
              Developer. Problem solver.
              <br />
              Your next collaborator.
            </small>
          </div>
          <div>
            <h2>
              A person behind
              <br />
              <em>every pixel.</em>
            </h2>
            <p>
              I’m Raj Puthawala, a full-stack developer based in Surat, India. I
              care about the details you notice—and the code you don’t.
            </p>
            <p>
              My experience spans collaborative platforms, business dashboards,
              and e-commerce interfaces. I bring that same hands-on approach to
              independent projects, from the first conversation to the final
              deployment.
            </p>
            <Link className="text-link" href="/about">
              A little more about me{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <div className="hiring-note">
              Building your team?{" "}
              <Link href="/about#experience">
                Explore my experience{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section container faq-section">
        <h2>
          A few things
          <br />
          <em>you might wonder.</em>
        </h2>
        <div className="faq-list">
          {[
            {
              q: "What kinds of projects can we work on?",
              a: "Business websites, custom React and Next.js frontends, e-commerce experiences, dashboards, and full-stack web applications. If you already have a product, I can also help with a scoped set of features or improvements.",
            },
            {
              q: "Can you work with my designer or team?",
              a: "Yes. I can implement existing designs, work alongside your team, or take responsibility for a defined development scope. We’ll agree on the working arrangement before starting.",
            },
            {
              q: "How do you work out the cost and timeline?",
              a: "It depends on the scope, integrations, and what is ready at the start. Tell me what you’re building and I’ll help clarify the requirements before discussing an estimate.",
            },
            {
              q: "Are you also open to a full-time role?",
              a: "Yes. Freelance projects are my main focus here, and I’m also open to discussing the right developer role. Choose “Job opportunity” on the contact form, or explore my experience on the About page.",
            },
          ].map((item) => (
            <details key={item.q}>
              <summary>
                {item.q}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
