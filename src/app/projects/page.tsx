import type { Metadata } from "next";
import Projects from "@/components/Projects";
import { ContactCTA, PageHeading } from "@/components/PortfolioUI";
export const metadata: Metadata = {
  title: "Selected Work | Raj Puthawala",
  description:
    "Explore independent websites, full-stack experiments, and professional team projects by Raj Puthawala.",
  alternates: { canonical: "/projects" },
};
export default function ProjectsPage() {
  return (
    <>
      <div className="container page-content">
        <PageHeading
          title="Work, with purpose."
          description="Websites, storefronts, and applications. A collection of independent projects and work built as part of a team."
        />
        <Projects />
      </div>
      <ContactCTA />
    </>
  );
}
