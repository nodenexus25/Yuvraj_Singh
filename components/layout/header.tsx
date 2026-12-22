"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, Moon, Pause, Play, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Monogram } from "@/components/ui/monogram";
import { useMotionPreference } from "@/components/motion/motion-provider";
import type { Section } from "@/lib/content";

const emptySubscribe = () => () => {};
function useMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

function ThemeToggle() {
  const mounted = useMounted();
  const { resolvedTheme, setTheme } = useTheme();
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="inline-flex size-11 items-center justify-center rounded-md text-muted transition-colors hover:bg-accent-tint hover:text-accent"
      aria-label={mounted ? `Switch to ${dark ? "light" : "dark"} theme` : "Toggle theme"}
    >
      {mounted ? dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" /> : <span className="size-[18px]" />}
    </button>
  );
}

function MotionToggle() {
  const { enabled, ready, toggle } = useMotionPreference();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={ready ? enabled : undefined}
      className="inline-flex size-11 items-center justify-center rounded-md text-muted transition-colors hover:bg-accent-tint hover:text-accent"
      aria-label={enabled ? "Turn animations off" : "Turn animations on"}
      title={enabled ? "Animations on" : "Animations off"}
    >
      {enabled ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
    </button>
  );
}

function useScrollState() {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return { progress, scrolled };
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        let best: string | null = null;
        let bestRatio = 0;
        for (const id of ids) {
          const r = visible.get(id) ?? 0;
          if (r > bestRatio) {
            best = id;
            bestRatio = r;
          }
        }
        setActive(best);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.01, 0.1, 0.5, 1] },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

function NavLink({ section, active, onClick, large = false }: { section: Section; active: boolean; onClick?: () => void; large?: boolean }) {
  return (
    <Link
      href={`/#${section.id}`}
      onClick={onClick}
      aria-current={active ? "location" : undefined}
      className={`group flex flex-col items-start rounded-md font-mono leading-tight transition-colors ${
        large ? "min-h-11 justify-center px-2 py-2" : "min-h-11 justify-center px-2"
      } ${active ? "text-accent" : "text-muted hover:text-text"}`}
    >
      <span className={`${large ? "text-sm" : "text-[11px]"} text-accent`}>{section.number}</span>
      <span className={large ? "text-2xl font-sans font-semibold text-text" : "text-[13px]"}>{section.label}</span>
    </Link>
  );
}

function MobileMenu({ open, onClose, sections, active }: { open: boolean; onClose: () => void; sections: Section[]; active: string | null }) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex flex-col bg-bg/97 px-6 pt-4 pb-10 backdrop-blur-sm lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex h-14 items-center justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex size-11 items-center justify-center rounded-md text-muted hover:text-accent"
              aria-label="Close menu"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-4 flex-1 overflow-y-auto">
            <ul className="grid gap-1">
              {sections.map((s, i) => (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.03 * i, duration: 0.25 }}
                >
                  <NavLink section={s} active={active === s.id} onClick={onClose} large />
                </motion.li>
              ))}
            </ul>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Header({ sections }: { sections: Section[] }) {
  const { progress, scrolled } = useScrollState();
  const idsKey = sections.map((s) => s.id).join(",");
  const ids = useMemo(() => idsKey.split(","), [idsKey]);
  const active = useActiveSection(ids);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled ? "border-border bg-bg/88 shadow-[0_6px_24px_-12px_rgb(0_0_0/0.18)] backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 h-[2px] origin-left bg-accent"
        style={{ width: "100%", transform: `scaleX(${progress})` }}
      />
      <div className="mx-auto flex h-[var(--header-h)] max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/#top" className="flex min-h-11 items-center rounded-md text-text" aria-label="Yuvraj Singh Rawal, back to top">
          <Monogram className="h-7 w-auto" title="YSR" />
        </Link>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 xl:gap-2">
            {sections.map((s) => (
              <li key={s.id}>
                <NavLink section={s} active={active === s.id} />
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-0.5">
          <MotionToggle />
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md text-muted hover:text-accent lg:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </div>
      <MobileMenu open={menuOpen} onClose={closeMenu} sections={sections} active={active} />
    </header>
  );
}
