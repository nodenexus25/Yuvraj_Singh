"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { useMotionPreference } from "./motion-provider";

type RevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  "aria-labelledby"?: string;
};

/**
 * Fades and lifts `.reveal-item` children once as the block enters the viewport.
 * Server HTML is fully visible: only blocks that are still below the fold after
 * hydration, with animations on, are hidden and then revealed.
 */
export function Reveal({ as: Tag = "div", children, className, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const { enabled, ready } = useMotionPreference();

  useEffect(() => {
    const el = ref.current;
    if (!el || !ready) return;
    if (!enabled) {
      el.removeAttribute("data-reveal");
      return;
    }
    if (el.dataset.reveal === "in") return;
    const belowFold = () => el.getBoundingClientRect().top > window.innerHeight * 0.92;
    if (!belowFold()) return; // already visible: never hide it

    let observer: IntersectionObserver | null = null;
    // Arm only once a person scrolls. Crawlers, print and full-page screenshot tools
    // never scroll, so they always get the complete, visible page.
    const arm = () => {
      if (!belowFold()) return;
      el.querySelectorAll<HTMLElement>(".reveal-item").forEach((item, i) => item.style.setProperty("--i", String(Math.min(i, 12))));
      el.dataset.reveal = "pending";
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            el.dataset.reveal = "in";
            observer?.disconnect();
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.02 },
      );
      observer.observe(el);
    };
    window.addEventListener("scroll", arm, { once: true, passive: true });
    return () => {
      window.removeEventListener("scroll", arm);
      observer?.disconnect();
    };
  }, [enabled, ready]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
