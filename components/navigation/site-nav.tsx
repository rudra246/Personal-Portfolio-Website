"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { sections, type SectionId } from "@/data/navigation";
import { Compass } from "@/components/ui/doodles";

function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>("home");
  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id as SectionId);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return active;
}

export function SiteNav() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  // Mobile menu: Escape closes, focus stays inside, focus returns to the toggle.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a, button") ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab") {
        const items = focusables();
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 h-1 origin-left bg-adventure"
        style={{ scaleX: progress }}
      />
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border-2 border-ink bg-paper/95 py-2 pl-2 pr-2 shadow-hard backdrop-blur-sm sm:pl-3"
      >
        <a href="#home" className="group flex items-center gap-2 rounded-xl pr-2" aria-label="Rudradeep Roy, back to top">
          <span className="grid size-10 place-items-center rounded-xl border-2 border-ink bg-treasure font-display text-lg font-bold leading-none transition-transform group-hover:-rotate-6">
            RR
          </span>
          <span className="hidden font-display text-lg font-semibold leading-none sm:inline">Rudradeep Roy</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {sections.map((s) => {
            const isActive = active === s.id;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative block rounded-lg px-3 py-2 text-[0.94rem] font-medium transition-colors hover:bg-ink/5 ${
                    isActive ? "text-ink" : "text-ink-soft"
                  }`}
                >
                  {s.label}
                  {isActive && (
                    <motion.span
                      layoutId={reduce ? undefined : "nav-underline"}
                      className="absolute inset-x-3 -bottom-0.5 h-[3px] rounded-full bg-adventure"
                      transition={{ type: "spring", stiffness: 500, damping: 40 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="mobile-map"
          className="flex min-h-11 items-center gap-2 rounded-xl border-2 border-ink bg-adventure px-4 font-semibold text-ink lg:hidden"
        >
          <Menu className="size-5" strokeWidth={2.25} aria-hidden="true" />
          Map
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-map"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site map"
            className="fixed inset-0 z-[70] flex flex-col bg-paper px-6 pb-10 pt-5 lg:hidden"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -24 }}
            transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-soft">Where to next?</p>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  toggleRef.current?.focus();
                }}
                className="grid size-11 place-items-center rounded-xl border-2 border-ink bg-paper shadow-hard"
                aria-label="Close map"
              >
                <X className="size-5" strokeWidth={2.25} aria-hidden="true" />
              </button>
            </div>
            <ol className="relative mt-8 flex flex-1 flex-col justify-center gap-1 border-l-2 border-dashed border-adventure pl-6">
              {sections.map((s, i) => (
                <li key={s.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[33px] top-1/2 size-4 -translate-y-1/2 rounded-full border-2 border-ink ${
                      active === s.id ? "bg-adventure" : "bg-paper"
                    }`}
                  />
                  <a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === s.id ? "location" : undefined}
                    className="flex items-baseline gap-3 py-2"
                  >
                    <span className="font-mono text-xs text-ink-soft">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-[2rem] font-semibold leading-tight">{s.label}</span>
                  </a>
                </li>
              ))}
            </ol>
            <Compass className="absolute bottom-8 right-6 size-20 text-ink opacity-80" />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
