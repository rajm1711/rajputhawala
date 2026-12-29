"use client";

import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FadeIn } from "@/components/ui/motion";
import SectionLabel from "@/components/ui/SectionLabel";

const faqs = [
  {
    id: "projects",
    number: "01",
    q: "What kinds of freelance projects do you take on?",
    a: "Business websites, conversion-focused landing pages, website redesigns, custom e-commerce storefronts, dashboards, and full-stack web applications. If you already have an existing site or product, I can also help with scoped features or improvements.",
  },
  {
    id: "international",
    number: "02",
    q: "Do you work with clients outside India?",
    a: "Yes. I work remotely with clients and teams across time zones, keeping communication clear through email, Slack, GitHub, and scheduled milestone calls.",
  },
  {
    id: "redesign",
    number: "03",
    q: "Can you redesign or improve my existing website?",
    a: "Yes. I can audit your current site for layout, mobile responsiveness, accessibility, and performance issues, then modernize the UI and frontend code without losing your content or SEO structure.",
  },
  {
    id: "teams",
    number: "04",
    q: "Can you collaborate with my designer or existing team?",
    a: "Absolutely. I can translate Figma designs into production React/Next.js code, work alongside your in-house developers, or own a clearly scoped feature or build end to end.",
  },
  {
    id: "timelines",
    number: "05",
    q: "How long does a typical project take?",
    a: "Timelines depend on scope, integrations, content readiness, and feedback speed. After discussing what you’re building, I’ll share a realistic milestone schedule before work begins.",
  },
  {
    id: "pricing",
    number: "06",
    q: "How do pricing and estimates work?",
    a: "Every quote is tailored to your project’s specific deliverables and complexity. You’ll receive a clear scope and written estimate upfront before starting.",
  },
  {
    id: "ownership",
    number: "07",
    q: "Who owns the source code after delivery?",
    a: "You receive full ownership of the custom project code and repository upon completion, while open-source libraries and third-party services remain governed by their own licenses.",
  },
  {
    id: "roles",
    number: "08",
    q: "Are you also open to full-time developer roles?",
    a: "Yes. Freelance projects are my primary focus here, and I’m open to discussing the right full-time role. Select “Job opportunity” on the contact form or explore my experience on the About page.",
  },
];

export default function FAQSection() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section
      id="faq"
      className="section container"
      aria-labelledby="faq-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="grid gap-12 lg:grid-cols-12">
        <FadeIn className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionLabel number="05" accented>
              FAQ
            </SectionLabel>
            <h2 id="faq-heading" className="mt-4">
              A few things
              <br />
              <em>you might wonder.</em>
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#55584f]">
              Straight answers on scope, collaboration, timelines, and handover
              before we kick off a project.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="lg:col-span-8">
          <Accordion
            type="single"
            collapsible
            defaultValue="projects"
            className="border-t border-border"
          >
            {faqs.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger className="py-5 text-left hover:no-underline">
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs font-semibold text-[#a33a1d]">
                      {item.number}
                    </span>
                    <span className="font-heading text-lg font-medium text-foreground">
                      {item.q}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pl-9 pr-4 text-[15px] leading-relaxed text-[#55584f]">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <Card className="mt-10 flex flex-col justify-between gap-5 border-border bg-sage/60 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-[#a33a1d]"
                aria-hidden="true"
              >
                <MessageSquare className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-medium text-foreground">
                  Still have a question?
                </h3>
                <p className="mt-1 text-sm text-[#55584f]">
                  Share a little about what you’re planning and I’ll help you
                  find the right approach.
                </p>
              </div>
            </div>
            <Button asChild variant="accent" size="sm" className="shrink-0">
              <Link href="/contact">
                <span>Let’s talk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
}
