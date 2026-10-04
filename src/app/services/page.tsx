import type { Metadata } from "next";
import {
  ContactCTA,
  PageHeading,
  Process,
  ServicesSection,
} from "@/components/PortfolioUI";
export const metadata: Metadata = {
  title: "Freelance Web Development Services | Raj Puthawala",
  description:
    "Websites, React and Next.js frontends, custom web applications, and e-commerce development. Work directly with a freelance full-stack developer.",
  alternates: { canonical: "/services" },
};
export default function ServicesPage() {
  return (
    <>
      <div className="container">
        <PageHeading
          title="From idea to a working website."
          description="Practical development help for your next launch, your existing product, or the part your team needs an extra pair of hands on."
        />
      </div>
      <ServicesSection full />
      <Process />
      <ContactCTA />
    </>
  );
}
