import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/data/articlesData";
import { ContactCTA, PageHeading } from "@/components/PortfolioUI";
export const metadata: Metadata = {
  title: "Development Notes | Raj Puthawala",
  description:
    "Notes on React, Next.js, APIs, and the decisions that go into building for the web.",
  alternates: { canonical: "/articles" },
};
export default function Page() {
  return (
    <>
      <div className="container page-content">
        <PageHeading
          title="Notes from the workbench."
          description="Thoughts on building for the web: the tools, the trade-offs, and the details worth getting right."
        />
        <div className="note-list">
          {articles.map((item) => (
            <Link
              className="note-row"
              href={"/articles/" + item.slug}
              key={item.slug}
            >
              <span>
                {item.category}
                <br />
                {item.readTime}
              </span>
              <div>
                <h2>{item.title}</h2>
                <p>{item.excerpt}</p>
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
