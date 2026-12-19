"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Layers,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const smoothEase = [0.16, 1, 0.3, 1] as const;

const capabilities = [
  { label: "Websites & Landing Pages", icon: Code2 },
  { label: "E-Commerce Storefronts", icon: ShoppingBag },
  { label: "Full-Stack Web Apps", icon: Layers },
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const stageRef = React.useRef<HTMLDivElement>(null);

  // Pointer-driven 3D tilt physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 20, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 20, mass: 0.4 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const layerFrontX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const layerFrontY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const layerBackX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const layerBackY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const sheenX = useTransform(smoothX, [-0.5, 0.5], ["0%", "100%"]);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], ["0%", "100%"]);
  const sheenBg = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.28) 0%, transparent 55%)`
  );

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (shouldReduceMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }

  function handlePointerLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const enter = (delay = 0, y = 16) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: smoothEase },
        };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-border/80 bg-background"
    >
      {/* Subtle architectural warm grid & ambient depth washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(36,40,32,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(36,40,32,0.035) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 75% at 50% 35%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 75% at 50% 35%, black 35%, transparent 100%)",
        }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[6%] h-[460px] w-[460px] rounded-full opacity-65"
        style={{
          background:
            "radial-gradient(circle, rgba(229,180,154,0.45) 0%, rgba(232,236,226,0.3) 45%, transparent 72%)",
        }}
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.08, 1], x: [0, -14, 0], y: [0, 10, 0] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-6%] h-[340px] w-[340px] rounded-full opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(232,236,226,0.7) 0%, transparent 70%)",
        }}
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.06, 1], x: [0, 16, 0], y: [0, -12, 0] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container relative z-10 pb-12 pt-14 md:pb-16 md:pt-20 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Freelance Positioning & CTAs */}
          <div className="lg:col-span-6">
            <motion.div
              {...enter(0, 12)}
              className="mb-7 flex flex-wrap items-center gap-2.5"
            >
              <Badge
                variant="outline"
                className="gap-2 border-border bg-background/90 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-sm"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2f7d5b] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2f7d5b]" />
                </span>
                Available for freelance projects
              </Badge>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5c6057]">
                Surat, IN · Remote Worldwide
              </span>
            </motion.div>

            <motion.h1
              {...enter(0.06, 16)}
              className="font-heading text-[clamp(44px,5.2vw,74px)] font-medium leading-[1.06] tracking-[-0.04em] text-foreground"
            >
              Crafting websites &amp;{" "}
              <em className="font-serif font-normal italic text-[#a33a1d]">
                web apps
              </em>
              <br className="hidden sm:block" /> that move businesses forward.
            </motion.h1>

            <motion.p
              {...enter(0.12, 16)}
              className="mt-6 max-w-[520px] text-base leading-[1.72] text-[#55584f] sm:text-[17px]"
            >
              I’m Raj Puthawala, a freelance full-stack developer building fast
              Next.js websites, custom e-commerce storefronts, and scalable web
              applications—direct 1-on-1 collaboration from scope to launch.
            </motion.p>

            <motion.div
              {...enter(0.18, 16)}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.2, ease: smoothEase }}
              >
                <Button asChild size="lg" variant="accent" className="shadow-sm">
                  <Link href="/contact" className="group">
                    <span>Start a project</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>
              </motion.div>
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.2, ease: smoothEase }}
              >
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-background/80"
                >
                  <a href="#work" className="group">
                    <span>Explore selected work</span>
                    <ArrowDown
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            {/* Compact capability strip */}
            <motion.div
              {...enter(0.24, 14)}
              className="mt-10 grid gap-3 border-t border-border/90 pt-6 sm:grid-cols-3"
            >
              {capabilities.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 text-xs font-medium text-[#43483e]"
                >
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-sage/70 text-[#a33a1d]"
                    aria-hidden="true"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="leading-snug">{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Layered Showcase */}
          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative lg:col-span-6 lg:pl-4"
            style={{ perspective: "1200px" }}
          >
            <motion.div
              {...enter(0.14, 22)}
              className="relative mx-auto max-w-[560px]"
              style={{
                transformStyle: "preserve-3d",
                rotateX: shouldReduceMotion ? 0 : rotateX,
                rotateY: shouldReduceMotion ? 0 : rotateY,
              }}
            >
              {/* 3D Back Layer: Architectural terracotta orbital ring & glowing sphere */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-10 hidden h-44 w-44 rounded-full border border-[#b94627]/25 sm:block"
                style={{
                  x: shouldReduceMotion ? 0 : layerBackX,
                  y: shouldReduceMotion ? 0 : layerBackY,
                  transform: "translateZ(-40px) rotateX(62deg)",
                }}
                animate={shouldReduceMotion ? undefined : { rotateZ: [0, 360] }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#b94627] shadow-[0_0_16px_rgba(185,70,39,0.65)]" />
              </motion.div>

              {/* Soft 3D ceramic orb behind bottom-right */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 right-6 hidden h-24 w-24 rounded-full sm:block"
                style={{
                  x: shouldReduceMotion ? 0 : layerBackX,
                  y: shouldReduceMotion ? 0 : layerBackY,
                  transform: "translateZ(-30px)",
                  background:
                    "radial-gradient(circle at 35% 30%, #f5a081 0%, #c64f2d 55%, #6e2410 100%)",
                  boxShadow: "0 20px 38px -12px rgba(185, 70, 39, 0.45)",
                }}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, -10, 0], scale: [1, 1.04, 1] }
                }
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Mid 3D Layer: Main Featured Storefront Frame with interactive light sheen */}
              <div
                className="relative overflow-hidden rounded-2xl border border-border bg-[#e8ddd5] p-3.5 pb-0 shadow-[0_28px_64px_-24px_rgba(36,40,32,0.32)] sm:p-5 sm:pb-0"
                style={{ transform: "translateZ(20px)" }}
              >
                {/* Dynamic pointer sheen */}
                {!shouldReduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 opacity-70 mix-blend-soft-light"
                    style={{ background: sheenBg }}
                  />
                )}

                <Link
                  href="/projects/swan-ecommerce"
                  aria-label="Explore the Swan & Co e-commerce project"
                  className="group relative z-0 block overflow-hidden rounded-t-xl border border-b-0 border-black/10 bg-white"
                >
                  <div
                    className="flex items-center justify-between border-b border-black/5 bg-[#faf9f6] px-3.5 py-2 text-[10px] text-[#5c6057]"
                    aria-hidden="true"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#e39b86]" />
                      <span className="h-2 w-2 rounded-full bg-[#d9c48c]" />
                      <span className="h-2 w-2 rounded-full bg-[#9ab59f]" />
                    </div>
                    <span className="truncate font-mono text-[10px]">
                      swan-ecom-one.vercel.app
                    </span>
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <div className="relative aspect-[16/11] w-full overflow-hidden">
                    <Image
                      src="/images/projects/swan-live.webp"
                      alt="Swan & Co e-commerce storefront built by Raj Puthawala"
                      fill
                      priority
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 92vw, 46vw"
                    />
                  </div>
                </Link>
              </div>

              {/* Front 3D Layer: Floating Top-Left Mini Stack Chip */}
              <motion.div
                aria-hidden="true"
                className="absolute -left-4 top-8 hidden items-center gap-2 rounded-full border border-border bg-background/95 px-3.5 py-1.5 text-[11px] font-medium text-foreground shadow-[0_12px_28px_-12px_rgba(36,40,32,0.28)] backdrop-blur-md sm:inline-flex"
                style={{
                  x: shouldReduceMotion ? 0 : layerFrontX,
                  y: shouldReduceMotion ? 0 : layerFrontY,
                  transform: "translateZ(64px)",
                }}
                animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <Sparkles className="h-3.5 w-3.5 text-[#a33a1d]" />
                Next.js 15 · TypeScript
              </motion.div>

              {/* Front 3D Layer: Floating Top-Right Trust Pill */}
              <motion.div
                {...enter(0.28, 12)}
                className="absolute -right-3 -top-4 hidden rounded-xl border border-border bg-background/95 px-4 py-2.5 shadow-[0_16px_36px_-14px_rgba(36,40,32,0.3)] backdrop-blur-md sm:flex sm:items-center sm:gap-3"
                style={{
                  x: shouldReduceMotion ? 0 : layerFrontX,
                  y: shouldReduceMotion ? 0 : layerFrontY,
                  transform: "translateZ(68px)",
                }}
                animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-sage text-[#273b33]"
                  aria-hidden="true"
                >
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <span className="block text-xs font-semibold text-foreground">
                    Direct 1-on-1 delivery
                  </span>
                  <span className="block text-[11px] text-[#5c6057]">
                    Clean code &amp; handover
                  </span>
                </div>
              </motion.div>

              {/* Front 3D Layer: Floating Bottom-Left Live App Card (EdgeIQ) */}
              <motion.div
                {...enter(0.32, 16)}
                className="mt-4 sm:absolute sm:-bottom-8 sm:-left-6 sm:mt-0 sm:w-[235px]"
                style={{
                  x: shouldReduceMotion ? 0 : layerFrontX,
                  y: shouldReduceMotion ? 0 : layerFrontY,
                  transform: "translateZ(56px)",
                }}
                animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <Link
                  href="/projects/edge-iq"
                  className="group block overflow-hidden rounded-xl border border-[#273b33]/25 bg-[#273b33] p-2 text-[#e9ede4] shadow-[0_22px_44px_-14px_rgba(20,32,27,0.48)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between px-1 pb-1.5 text-[10px]">
                    <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-[#d2d8ce]">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#68d391]"
                        aria-hidden="true"
                      />
                      Live build
                    </span>
                    <ArrowUpRight
                      className="h-3 w-3 text-[#f3a88c] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-white/10 bg-[#1a2822]">
                    <Image
                      src="/images/projects/edgeiq-live.webp"
                      alt="EdgeIQ real-time market intelligence dashboard"
                      fill
                      className="object-cover object-top"
                      sizes="240px"
                    />
                  </div>
                  <div className="px-1 pt-2">
                    <span className="block text-xs font-medium text-white">
                      EdgeIQ Dashboard
                    </span>
                    <span className="block text-[10px] text-[#c7cfc3]">
                      Next.js · WebSockets · NLP
                    </span>
                  </div>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Editorial Stack Strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-[#5c6057] sm:flex-row sm:items-center lg:mt-20">
          <span className="font-medium text-[#43483e]">
            Thoughtful interfaces. Solid engineering underneath.
          </span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px]">
            <span>Next.js</span>
            <span className="text-border">/</span>
            <span>React</span>
            <span className="text-border">/</span>
            <span>TypeScript</span>
            <span className="text-border">/</span>
            <span>Node.js</span>
            <span className="text-border">/</span>
            <span>Tailwind CSS</span>
            <span className="text-border">/</span>
            <span>Stripe</span>
          </div>
        </div>
      </div>
    </section>
  );
}
