"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/projects", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/articles", label: "Notes" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link className="wordmark" href="/" aria-label="Raj Puthawala, home">
          raj<span className="wordmark-dot">.</span>
          <span className="wordmark-name">puthawala</span>
        </Link>

        {/* Pill navigation bar adapted to our warm editorial palette */}
        <nav
          className="hidden items-center gap-1 rounded-full border border-border bg-background/90 p-1 shadow-sm backdrop-blur-md md:flex"
          aria-label="Main navigation"
        >
          {links.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                  isActive
                    ? "bg-sage font-medium text-foreground"
                    : "text-[#55584f] hover:bg-card/80 hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Button asChild size="sm" variant="default" className="hidden md:inline-flex">
          <Link href="/contact">
            <span>Let’s talk</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>

        <button
          ref={toggle}
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="mobile-nav container"
          aria-label="Mobile navigation"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={pathname.startsWith(link.href) ? "page" : undefined}
            >
              {link.label}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)}>
            Discuss a project <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  );
}
