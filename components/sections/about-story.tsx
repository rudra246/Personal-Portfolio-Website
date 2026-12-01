"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { AboutBeat } from "@/data/profile";

const moods: Record<AboutBeat["mood"], { src: string; alt: string }> = {
  happy: { src: "/illustrations/mascot/happy.webp", alt: "Illustrated Rudra laughing" },
  thinking: { src: "/illustrations/mascot/thinking.webp", alt: "Illustrated Rudra thinking, finger on chin" },
  surprised: { src: "/illustrations/mascot/surprised.webp", alt: "Illustrated Rudra looking surprised" },
  zone: { src: "/illustrations/mascot/zone.webp", alt: "Illustrated Rudra relaxing with headphones on" },
};

/**
 * The long-form intro, split into story beats. A sticky mascot beside the text
 * changes expression to match whichever beat is being read.
 */
export function AboutStory({ beats }: { beats: AboutBeat[] }) {
  const [current, setCurrent] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(Number((entry.target as HTMLElement).dataset.beat));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const beat = beats[current];
  const mood = moods[beat.mood];

  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-14 lg:grid-cols-[minmax(0,1fr)_17rem]">
      <div className="max-w-[38rem] space-y-10">
        {beats.map((b, i) => (
          <div
            key={b.mood}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-beat={i}
            className="space-y-4"
          >
            {/* On small screens each beat gets its own inline reaction */}
            <div className="flex items-center gap-3 md:hidden" aria-hidden="true">
              <Image
                src={moods[b.mood].src}
                alt=""
                width={196}
                height={204}
                sizes="56px"
                className="size-14 rounded-full border-2 border-ink bg-paper-deep object-cover"
              />
              <span className="rounded-xl border-2 border-ink bg-paper px-3 py-1 font-display text-base font-semibold">
                {b.bubble}
              </span>
            </div>
            {b.paragraphs.map((p, j) =>
              i === 0 && j === 1 ? (
                <p
                  key={j}
                  className="border-l-4 border-adventure py-1 pl-5 font-display text-[1.6rem] font-medium leading-snug text-ink sm:text-[1.85rem]"
                >
                  {p}
                </p>
              ) : (
                <p key={j} className={i === 1 && j === 0 ? "font-display text-2xl font-semibold" : "text-ink-soft"}>
                  {p}
                </p>
              ),
            )}
          </div>
        ))}
      </div>

      {/* Sticky reacting mascot (tablet and up) */}
      <div className="hidden md:block" aria-hidden="true">
        <div className="sticky top-[calc(var(--nav-offset)+2rem)]">
          <div className="relative">
            <div className="relative aspect-square overflow-hidden rounded-[1.25rem] border-[2.5px] border-ink bg-paper-deep shadow-hard-lg">
              <span className="halftone-soft absolute inset-0" />
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={beat.mood}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                >
                  <Image src={mood.src} alt="" fill sizes="272px" className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={beat.bubble}
                className="absolute -left-10 -top-8 max-w-[12rem] rounded-2xl border-2 border-ink bg-paper px-4 py-2 font-display text-lg font-semibold leading-tight shadow-hard"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                {beat.bubble}
                <span className="absolute -bottom-[9px] right-8 size-4 rotate-45 border-b-2 border-r-2 border-ink bg-paper" />
              </motion.p>
            </AnimatePresence>
            <ol className="mt-5 flex gap-2">
              {beats.map((b, i) => (
                <li
                  key={b.mood}
                  className={`h-2 flex-1 rounded-full border border-ink transition-colors ${i <= current ? "bg-adventure" : "bg-paper"}`}
                />
              ))}
            </ol>
            <p className="mt-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-soft">
              Episode {current + 1} of {beats.length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
