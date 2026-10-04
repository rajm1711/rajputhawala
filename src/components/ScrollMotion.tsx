"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const targets = [
  ".section-heading",
  ".project-card",
  ".section-intro",
  ".service-list > details",
  ".process-list > li",
  ".about-home-grid > *",
  ".faq-section > h2",
  ".faq-list > details",
  ".contact-cta > .container",
].join(",");

/** Progressive enhancement: content stays visible without JavaScript or motion. */
export default function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const main = document.querySelector("main");
    if (!main || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observed = new WeakSet<Element>();
    const played = new WeakSet<Element>();
    const animations = new Map<Element, Animation>();

    const observer = new IntersectionObserver((entries) => {
      let stagger = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting || played.has(entry.target)) continue;
        played.add(entry.target);
        observer.unobserve(entry.target);
        if (preference.matches || entry.target.contains(document.activeElement)) continue;

        const isRow = entry.target.matches("details");
        const isCard = entry.target.matches(".project-card");
        const animation = entry.target.animate(
          [
            { opacity: 0.12, transform: isRow ? "translateX(-16px)" : `translateY(${isCard ? 32 : 20}px)` },
            { opacity: 1, transform: "translate(0, 0)" },
          ],
          {
            duration: isCard ? 650 : 500,
            delay: Math.min(stagger++ * 70, 140),
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "backwards",
          },
        );
        animations.set(entry.target, animation);
        animation.onfinish = () => animations.delete(entry.target);
      }
    }, { threshold: 0.08 });

    function observeNewContent() {
      main!.querySelectorAll(targets).forEach(element => {
        if (observed.has(element)) return;
        observed.add(element);
        observer.observe(element);
      });
    }
    function stopMotion() {
      animations.forEach(animation => animation.cancel());
      animations.clear();
    }
    function onPreferenceChange() {
      if (preference.matches) stopMotion();
    }
    function onFocus(event: FocusEvent) {
      animations.forEach((animation, element) => {
        if (element.contains(event.target as Node)) {
          animation.cancel();
          animations.delete(element);
        }
      });
    }

    observeNewContent();
    // Client navigation and project filters can mount new cards after this effect.
    const mutations = new MutationObserver(observeNewContent);
    mutations.observe(main, { childList: true, subtree: true });
    preference.addEventListener("change", onPreferenceChange);
    main.addEventListener("focusin", onFocus);
    window.addEventListener("beforeprint", stopMotion);
    return () => {
      observer.disconnect();
      mutations.disconnect();
      stopMotion();
      preference.removeEventListener("change", onPreferenceChange);
      main.removeEventListener("focusin", onFocus);
      window.removeEventListener("beforeprint", stopMotion);
    };
  }, [pathname]);

  return null;
}
