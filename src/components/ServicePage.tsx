import Link from "next/link";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { services } from "@/data/portfolio";
import { ContactCTA, Process } from "./PortfolioUI";
export default function ServicePage({ slug }: { slug: string }) {
  const service = services.find((item) => item.slug === slug)!;
  return (
    <>
      <div className="container page-content">
        <Link className="text-link back-link" href="/services">
          <ArrowLeft size={16} aria-hidden="true" />
          All services
        </Link>
        <div className="page-heading">
          <h1>{service.title}</h1>
          <p>{service.description}</p>
        </div>
        <div className="detail-sections">
          <aside className="detail-aside">
            <h2>A good fit for</h2>
            <p>{service.fit}</p>
            <h2>Built with</h2>
            <p>{service.tools}</p>
          </aside>
          <div className="detail-body">
            <section>
              <h2>What we can build together</h2>
              <ul>
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2>Start with a clear scope.</h2>
              <p>
                Every project starts with a conversation about what you need,
                what you already have, and what success looks like. We’ll agree
                on the deliverables and timeline before development begins.
              </p>
            </section>
            <section>
              <h2>Have an existing project?</h2>
              <p>
                You don’t have to start from scratch. I can work from your
                designs, collaborate with your team, or take on a defined set of
                improvements to an existing application.
              </p>
            </section>
            <div className="detail-actions">
              <Link className="button" href="/contact">
                Discuss your project{" "}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link className="text-link" href="/projects">
                See related work <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Process />
      <ContactCTA />
    </>
  );
}
