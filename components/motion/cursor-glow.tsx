"use client";

import { useEffect } from "react";
import { useMotionPreference } from "./motion-provider";

/** Drifts the background glow slightly toward the cursor on desktop, when animations are on. */
export function CursorGlow() {
  const { enabled } = useMotionPreference();

  useEffect(() => {
    const root = document.documentElement;
    const fine = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    if (!enabled || !fine.matches) {
      root.style.removeProperty("--glow-x");
      root.style.removeProperty("--glow-y");
      return;
    }
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 160;
        const y = (e.clientY / window.innerHeight - 0.5) * 120;
        root.style.setProperty("--glow-x", `${x.toFixed(1)}px`);
        root.style.setProperty("--glow-y", `${y.toFixed(1)}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [enabled]);

  return null;
}
