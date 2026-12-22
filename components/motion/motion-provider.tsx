"use client";

import { MotionConfig } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

type MotionState = { enabled: boolean; ready: boolean; toggle: () => void };

const MotionContext = createContext<MotionState>({ enabled: false, ready: false, toggle: () => {} });

const STORAGE_KEY = "ysr-motion";

/** Reads the saved preference, defaulting to off when the OS asks for reduced motion. */
function initialPreference(): boolean {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "on") return true;
    if (saved === "off") return false;
  } catch {
    /* storage unavailable */
  }
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Runs after hydration only, so server HTML never depends on it.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from browser-only APIs
    setEnabled(initialPreference());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.motion = enabled ? "on" : "off";
  }, [enabled, ready]);

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  return (
    <MotionContext.Provider value={{ enabled, ready, toggle }}>
      <MotionConfig reducedMotion={enabled ? "never" : "always"}>{children}</MotionConfig>
    </MotionContext.Provider>
  );
}

export function useMotionPreference() {
  return useContext(MotionContext);
}
