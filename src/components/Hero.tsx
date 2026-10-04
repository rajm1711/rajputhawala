import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
export default function Hero() {
  return (
    <section className="hero container">
      <div className="hero-copy">
        <h1>
          Your next big idea.
          <br />
          <em>Let’s build it.</em>
        </h1>
        <p>
          I’m Raj, a freelance full-stack developer. I build thoughtful websites
          and web apps for businesses ready to take their next step.
        </p>
        <div className="hero-actions">
          <Link className="button" href="/contact">
            Discuss a project <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <a className="text-link" href="#work">
            See my work <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="availability">
          <span aria-hidden="true" />
          Available for freelance projects
          <span className="availability-location">Surat, India · Remote</span>
        </div>
      </div>
      <div className="hero-preview">
        <div className="hero-project-frame">
          <div className="browser-chrome" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>swan — e-commerce experience</span>
            <ArrowUpRight size={13} />
          </div>
          <Link
            href="/projects/swan-ecommerce"
            aria-label="View the Swan E-Commerce project"
          >
            <Image
              src="/images/projects/swan-live.webp"
              alt="Swan E-Commerce storefront, a project by Raj Puthawala"
              width={1440}
              height={1000}
              priority
              sizes="(max-width: 900px) 90vw, 46vw"
            />
          </Link>
        </div>
        <div className="hero-preview-caption">
          <span>
            Designed to be used.
            <br />
            <strong>Built to work.</strong>
          </span>
          <Link
            href="/projects/swan-ecommerce"
            className="round-link"
            aria-label="Explore Swan E-Commerce"
          >
            <ArrowUpRight size={22} />
          </Link>
        </div>
      </div>
      <div className="hero-foot">
        <span>Good on the surface. Solid underneath.</span>
        <div>
          React <span>/</span> Next.js <span>/</span> Node.js <span>/</span>{" "}
          TypeScript
        </div>
      </div>
    </section>
  );
}
