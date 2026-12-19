"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Blocks,
  Code2,
  Database,
  Server,
  Wrench,
} from "lucide-react";
import { skillCategories } from "@/data/resumeData";
import { Card } from "@/components/ui/card";
import { FadeIn } from "@/components/ui/motion";
import SectionLabel from "@/components/ui/SectionLabel";

const categoryIcons: Record<string, typeof Code2> = {
  "Frontend Development": Blocks,
  "Backend & Systems": Server,
  "Databases & Cloud": Database,
  Languages: Code2,
  "Tools & Integrations": Wrench,
};

export default function TechStackSection() {
  const [active, setActive] = useState(skillCategories[1].title); // Default to Frontend Development
  const shouldReduceMotion = useReducedMotion();

  const current =
    skillCategories.find((c) => c.title === active) || skillCategories[0];

  return (
    <section
      id="stack"
      className="section container"
      aria-labelledby="stack-heading"
    >
      <FadeIn className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel accented>Technical Toolkit</SectionLabel>
          <h2 id="stack-heading" className="mt-4">
            Modern tools,
            <br />
            <em>thoughtfully chosen.</em>
          </h2>
        </div>
        <p className="max-w-md text-[15px] leading-relaxed text-[#55584f]">
          Focused on production-tested React, Next.js, TypeScript, and Node.js
          ecosystems—organized by layer instead of an overwhelming logo wall.
        </p>
      </FadeIn>

      {/* Filterable Pill Tabs */}
      <FadeIn delay={0.06}>
        <div
          role="tablist"
          aria-label="Technology categories"
          className="mb-8 flex flex-wrap gap-2"
        >
          {skillCategories.map((category) => {
            const isActive = category.title === active;
            const Icon = categoryIcons[category.title] || Code2;
            return (
              <button
                key={category.title}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActive(category.title)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
                  isActive
                    ? "border-foreground bg-foreground text-background shadow-sm"
                    : "border-border bg-background/80 text-[#4f534a] hover:border-[#b9beb2] hover:bg-sage/60"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{category.title}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Skill Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.title}
            role="tabpanel"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          >
            {current.skills.map((skill, idx) => (
              <Card
                key={skill.name}
                className="flex items-center justify-between gap-3 border-border bg-background/80 px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40"
              >
                <span className="font-medium text-sm text-foreground">
                  {skill.name}
                </span>
                <span className="font-mono text-[10px] text-[#5c6057]">
                  0{idx + 1}
                </span>
              </Card>
            ))}
          </motion.div>
        </AnimatePresence>
      </FadeIn>
    </section>
  );
}
