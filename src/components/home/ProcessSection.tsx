import Link from "next/link";
import { ArrowUpRight, Check, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import SectionLabel from "@/components/ui/SectionLabel";

const steps = [
  {
    number: "01",
    phase: "Discovery & Scope",
    title: "Start with the right questions",
    summary:
      "We clarify your business goals, target users, required features, and timeline before writing code.",
    milestones: [
      "Requirements & feasibility review",
      "Clear scope & milestone schedule",
      "Recommended stack & architecture",
    ],
    icon: Sparkles,
  },
  {
    number: "02",
    phase: "Iterative Build",
    title: "Build, share, refine",
    summary:
      "Development happens in focused stages with staging previews so you can test progress and share feedback early.",
    milestones: [
      "Responsive UI & core features",
      "Live staging links for review",
      "Direct feedback & polish cycles",
    ],
    icon: Layers,
  },
  {
    number: "03",
    phase: "Launch & Handover",
    title: "Launch with a proper handover",
    summary:
      "Important flows are checked, deployment is prepared, and you receive clean source code and setup documentation.",
    milestones: [
      "Cross-device & accessibility checks",
      "Production deployment & DNS setup",
      "Clean code & repository handover",
    ],
    icon: ShieldCheck,
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="section container"
      aria-labelledby="process-heading"
    >
      <FadeIn className="mb-14 grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <SectionLabel number="03" accented>
            How We Work
          </SectionLabel>
          <h2 id="process-heading" className="mt-4">
            One developer.
            <br />
            <em>A clear way forward.</em>
          </h2>
        </div>
        <div className="md:col-span-5">
          <p className="max-w-md text-[15px] leading-relaxed text-[#55584f]">
            You work directly with the person writing the code—no account
            managers, no guesswork, just steady progress from kickoff to launch.
          </p>
        </div>
      </FadeIn>

      <StaggerGroup className="grid gap-6 md:grid-cols-3">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <StaggerItem key={step.number}>
              <Card className="flex h-full flex-col border-border bg-background/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#b9beb2]">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="gap-2 font-mono text-[11px]">
                    <span className="font-semibold text-[#a33a1d]">
                      {step.number}
                    </span>
                    <span className="text-[#8e9288]">/</span>
                    <span className="font-sans uppercase tracking-wider text-foreground">
                      {step.phase}
                    </span>
                  </Badge>
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-sage/60 text-foreground"
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                <h3 className="mt-6 text-2xl font-medium tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#55584f]">
                  {step.summary}
                </p>

                <Separator className="my-6" />

                <ul className="space-y-2.5 text-sm text-foreground">
                  {step.milestones.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#a33a1d]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6 text-right font-mono text-[11px] text-[#5c6057]">
                  Stage {index + 1} of 3
                </div>
              </Card>
            </StaggerItem>
          );
        })}
      </StaggerGroup>

      <FadeIn delay={0.1} className="mt-10">
        <Card className="flex flex-col justify-between gap-6 border-border bg-sage/60 p-7 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl">
            <Badge variant="accent" className="mb-3">
              Direct Partnership
            </Badge>
            <p className="text-sm leading-relaxed text-[#43483e] sm:text-base">
              Have existing Figma designs, an ongoing codebase, or a designer on
              your team? I integrate smoothly into your workflow via GitHub,
              Slack, and scheduled check-ins.
            </p>
          </div>
          <Button asChild variant="accent" className="shrink-0">
            <Link href="/contact">
              <span>Discuss your project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </Card>
      </FadeIn>
    </section>
  );
}
