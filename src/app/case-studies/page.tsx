import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { longFormCaseStudies } from "@/data/longFormCaseStudiesData";
import { ContactCTA, PageHeading } from "@/components/PortfolioUI";
export const metadata: Metadata = {
  title: "Case Studies | Raj Puthawala",
  description:
    "Technical notes on e-commerce systems, real-time collaboration, and full-stack application architecture.",
  alternates: { canonical: "/case-studies" },
};
export default function Page() {
  return (
    <>
      <div className="container page-content">
        <PageHeading
          title="A closer look at the build."
          description="Technical writeups on the decisions, trade-offs, and implementation behind the interfaces."
        />
        <div className="note-list">
          {longFormCaseStudies.map((item) => (
            <Link
              className="note-row"
              href={"/case-studies/" + item.slug}
              key={item.slug}
            >
              <span>
                {item.category}
                <br />
                {item.readTime}
              </span>
              <div>
                <h2>{item.title}</h2>
                <p>{item.tagline}</p>
              </div>
              <ArrowUpRight size={24} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
      <ContactCTA />
    </>
  );
}
