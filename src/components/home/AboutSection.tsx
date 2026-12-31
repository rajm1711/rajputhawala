import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Code2, Shield, Users2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FadeIn } from "@/components/ui/motion";
import SectionLabel from "@/components/ui/SectionLabel";

const principles = [
  {
    icon: Users2,
    title: "Direct collaboration",
    text: "Speak directly with the developer building your site—clear updates, honest estimates, no translation loss.",
  },
  {
    icon: Code2,
    title: "Practical engineering",
    text: "Clean React, Next.js, and TypeScript architecture focused on speed, responsiveness, and easy upkeep.",
  },
  {
    icon: Shield,
    title: "Full code ownership",
    text: "Well-organized source code and deployment notes handed over cleanly when your project launches.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="section border-y border-border bg-card/70"
      aria-labelledby="about-heading"
    >
      <div className="container grid items-center gap-12 lg:grid-cols-12">
        <FadeIn className="lg:col-span-5">
          <figure className="overflow-hidden rounded-2xl border border-border bg-background/80 p-3 shadow-sm">
            <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-sage">
              <Image
                src="/images/raj-puthawala.jpg"
                alt="Raj Puthawala — Freelance Full-Stack Developer based in Surat, India"
                fill
                className="object-cover object-[58%_58%]"
                sizes="(max-width: 1024px) 92vw, 40vw"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-3 px-2 pb-1 pt-3 text-xs text-[#5c6057]">
              <span className="font-medium text-foreground">Raj Puthawala</span>
              <span className="font-mono text-[11px]">
                Surat, India · Working Worldwide
              </span>
            </figcaption>
          </figure>
        </FadeIn>

        <FadeIn delay={0.1} className="lg:col-span-7">
          <SectionLabel number="04" accented>
            About
          </SectionLabel>
          <h2 id="about-heading" className="mt-4">
            A person behind
            <br />
            <em>every pixel.</em>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4f534a]">
            I’m Raj Puthawala, a freelance web and full-stack developer based in
            Surat, India. I care about the details your visitors notice—and the
            code quality they don’t.
          </p>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#5c6057]">
            My work spans business websites, custom e-commerce storefronts,
            collaborative platforms, and data-heavy dashboards. I bring the same
            hands-on focus to every freelance build, from initial discovery
            through production launch.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.title}
                  className="border-border bg-background/80 p-5"
                >
                  <Icon
                    className="h-4 w-4 text-[#a33a1d]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-heading text-base font-medium text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5c6057]">
                    {item.text}
                  </p>
                </Card>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild variant="default">
              <Link href="/about">
                <span>More about me</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Link
              href="/about#experience"
              className="text-link inline-flex items-center gap-1.5 text-sm"
            >
              <span>Hiring? View experience</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
