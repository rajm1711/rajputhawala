"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Layers,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/motion";
import SectionLabel from "@/components/ui/SectionLabel";

interface FreelanceService {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  stack: string[];
  route: string;
  inquiryQuery: string;
  icon: typeof Globe;
}

const freelanceServices: FreelanceService[] = [
  {
    id: "websites",
    number: "01",
    title: "Websites & Landing Pages",
    tagline: "Clear, fast, responsive websites built to convert visitors into inquiries.",
    description:
      "Whether launching a new business or promoting a specific offer, I turn your content and designs into a crisp, accessible website with solid SEO foundations and smooth interactions.",
    deliverables: [
      "Business and portfolio websites",
      "Conversion-focused landing pages",
      "Figma-to-Next.js implementation",
      "Responsive layouts & SEO foundations",
    ],
    idealFor: "Founders, small businesses, studios, and agency partners.",
    stack: ["Next.js", "React", "Tailwind CSS"],
    route: "/services/nextjs-development",
    inquiryQuery: "Website / Landing Page",
    icon: Globe,
  },
  {
    id: "redesign",
    number: "02",
    title: "Website Redesign & Modernisation",
    tagline: "Upgrade an outdated site for speed, clarity, and modern mobile usability.",
    description:
      "I review your existing site to remove layout friction, improve Core Web Vitals, sharpen visual hierarchy, and rebuild sluggish frontends with clean, maintainable React and Next.js code.",
    deliverables: [
      "Existing website UI/UX redesign",
      "Mobile responsiveness & accessibility fixes",
      "Performance and Core Web Vitals improvements",
      "Frontend modernisation & migration",
    ],
    idealFor: "Businesses whose current site feels dated, slow, or hard to use on mobile.",
    stack: ["Next.js", "TypeScript", "Core Web Vitals"],
    route: "/services/nextjs-development",
    inquiryQuery: "Website Redesign",
    icon: RefreshCw,
  },
  {
    id: "ecommerce",
    number: "03",
    title: "E-commerce Development",
    tagline: "Custom storefronts that make product discovery and checkout effortless.",
    description:
      "From expressive product storytelling to variant selection, cart drawers, and payment integrations, I build shopping experiences tailored to your brand instead of rigid templates.",
    deliverables: [
      "Custom storefront & collection experiences",
      "Product variants, filtering & cart flows",
      "Stripe & backend API integrations",
      "Mobile-first shopping & checkout UI",
    ],
    idealFor: "Independent brands and retailers needing a custom shopping experience.",
    stack: ["Next.js", "Node.js", "Stripe"],
    route: "/services/ecommerce-development",
    inquiryQuery: "E-commerce Storefront",
    icon: ShoppingBag,
  },
  {
    id: "webapps",
    number: "04",
    title: "Custom Web Applications & Dashboards",
    tagline: "Full-stack interfaces, SaaS tools, and CRMs built around real workflows.",
    description:
      "For products that need accounts, permissions, data grids, and real-time updates. I architect both the interactive frontend and the APIs and databases powering it.",
    deliverables: [
      "SaaS interfaces & business dashboards",
      "CRM tools & complex data tables",
      "Authentication, RBAC & REST/WebSocket APIs",
      "Testing, deployment & clean code handover",
    ],
    idealFor: "Startups, internal ops teams, and products needing an experienced developer.",
    stack: ["Next.js", "Node.js", "MongoDB", "PostgreSQL"],
    route: "/services/mern-development",
    inquiryQuery: "Web Application / SaaS",
    icon: Layers,
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="section border-y border-border bg-sage/70"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <FadeIn className="mb-14 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SectionLabel number="01" accented>
              Freelance Services
            </SectionLabel>
            <h2 id="services-heading" className="mt-4">
              Digital experiences,
              <br />
              <em>built around your business.</em>
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="max-w-md text-[15px] leading-relaxed text-[#55584f]">
              From a focused landing page to a full-stack web application, I
              offer direct freelance development with clear scope, clean code,
              and reliable delivery.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <Accordion
            type="single"
            collapsible
            defaultValue="websites"
            className="border-t border-[#c9cfc2]"
          >
            {freelanceServices.map((service) => {
              const Icon = service.icon;
              return (
                <AccordionItem
                  key={service.id}
                  value={service.id}
                  className="border-[#c9cfc2]"
                >
                  <AccordionTrigger className="group py-7 hover:no-underline">
                    <div className="flex flex-1 flex-col gap-2 text-left sm:flex-row sm:items-center sm:gap-6">
                      <span className="font-mono text-xs font-semibold tracking-wider text-[#a33a1d]">
                        {service.number}
                      </span>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background/80 text-foreground transition-colors group-hover:border-accent/40 group-hover:text-[#a33a1d]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="flex-1">
                        <span className="block font-heading text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                          {service.title}
                        </span>
                        <span className="mt-1 block font-sans text-sm font-normal text-[#5c6057]">
                          {service.tagline}
                        </span>
                      </div>
                    </div>
                  </AccordionTrigger>

                  <AccordionContent className="pb-8 pt-2">
                    <div className="grid gap-8 border-t border-dashed border-[#bfc6b8] pt-6 sm:pl-[4.5rem] lg:grid-cols-12">
                      <div className="lg:col-span-7">
                        <p className="max-w-xl text-[15px] leading-relaxed text-[#4f534a]">
                          {service.description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {service.stack.map((tech) => (
                            <Badge key={tech} variant="outline" className="bg-background/70">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                        <p className="mt-4 text-xs text-[#5c6057]">
                          <strong className="font-semibold text-foreground">
                            Best suited for:
                          </strong>{" "}
                          {service.idealFor}
                        </p>
                        <div className="mt-6 flex flex-wrap items-center gap-4">
                          <Button asChild size="sm" variant="default">
                            <Link
                              href={`/contact?subject=${encodeURIComponent(
                                service.inquiryQuery
                              )}`}
                            >
                              <span>Discuss this service</span>
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                          </Button>
                          <Button asChild size="sm" variant="link">
                            <Link href={service.route}>
                              <span>Service details</span>
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                          </Button>
                        </div>
                      </div>

                      <div className="lg:col-span-5">
                        <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5c6057]">
                          What’s included
                        </span>
                        <ul className="mt-3 space-y-2.5">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-foreground"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#a33a1d]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </FadeIn>
      </div>
    </section>
  );
}
