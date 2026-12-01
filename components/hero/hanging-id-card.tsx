"use client";

import Image from "next/image";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { RotateCw } from "lucide-react";

const front = {
  name: "Rudradeep Roy",
  role: "UX / Product Designer",
  classification: "Creative Explorer",
  status: "On an adventure",
};

const back = [
  { label: "Character type", value: "Curious Explorer" },
  { label: "Special ability", value: "Problem Solving" },
  { label: "Current quest", value: "Designing meaningful experiences" },
  { label: "Side quests", value: "Sports, music, art, anime and powerlifting" },
];

function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
}

type HangingIdCardProps = {
  /** Lanyard length in px above the card (top of strap starts off-canvas). */
  lanyard?: number;
  className?: string;
};

export function HangingIdCard({ lanyard = 150, className = "" }: HangingIdCardProps) {
  const reduce = useReducedMotion();
  const finePointer = useFinePointer();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { margin: "100px" });
  const [flipped, setFlipped] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const [hovered, setHovered] = useState(false);

  // Pendulum = slow idle sway + a pointer-driven nudge, both pivoting at the lanyard anchor.
  const idle = useMotionValue(0);
  const nudge = useSpring(0, { stiffness: 120, damping: 14 });
  const swing = useTransform(() => idle.get() + nudge.get());
  const tiltY = useSpring(0, { stiffness: 150, damping: 18 });
  const tiltX = useSpring(0, { stiffness: 150, damping: 18 });

  useEffect(() => {
    if (reduce || !inView) {
      const c = animate(idle, 0, { duration: 0.6 });
      return () => c.stop();
    }
    const amp = hovered ? 3.4 : 2;
    idle.set(-amp);
    const c = animate(idle, amp, {
      duration: hovered ? 1.6 : 3.2,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "mirror",
    });
    return () => c.stop();
  }, [reduce, inView, hovered, idle]);

  useEffect(() => {
    if (reduce || !finePointer || !inView) {
      nudge.set(0);
      tiltX.set(0);
      tiltY.set(0);
      return;
    }
    const onMove = (e: PointerEvent) => {
      const el = rootRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)));
      const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)));
      nudge.set(dx * -3);
      tiltY.set(dx * 14);
      tiltX.set(dy * -8);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, finePointer, inView, nudge, tiltX, tiltY]);

  const toggle = () => {
    setFlipped((f) => !f);
    setInteracted(true);
  };

  return (
    <div ref={rootRef} className={className}>
      <motion.div
        initial={{ y: -220 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 70, damping: 11, delay: 0.45 }}
      >
        <motion.div style={{ rotate: swing, transformOrigin: "50% 0%" }}>
          {/* Lanyard strap: starts above the hero edge and ends in a metal clip */}
          <svg
            aria-hidden="true"
            width="40"
            height={lanyard}
            viewBox={`0 0 40 ${lanyard}`}
            className="mx-auto block overflow-visible"
          >
            <rect x="13" y={-400} width="14" height={lanyard + 400 - 18} fill="var(--color-adventure)" stroke="var(--color-ink)" strokeWidth="2" />
            <line x1="20" y1={-400} x2="20" y2={lanyard - 20} stroke="var(--color-ink)" strokeWidth="1.2" strokeDasharray="5 4" opacity="0.55" />
            <rect x="11" y={lanyard - 22} width="18" height="10" rx="2" fill="#c9c3b5" stroke="var(--color-ink)" strokeWidth="2" />
            <path d={`M20 ${lanyard - 12} v 6`} stroke="var(--color-ink)" strokeWidth="2.5" />
            <ellipse cx="20" cy={lanyard + 2} rx="7" ry="8" fill="none" stroke="var(--color-ink)" strokeWidth="2.5" />
          </svg>

          <div className="[perspective:1100px]">
            <motion.div style={{ rotateX: tiltX, rotateY: tiltY }} className="[transform-style:preserve-3d]">
              <motion.button
                type="button"
                onClick={toggle}
                onPointerEnter={() => setHovered(true)}
                onPointerLeave={() => setHovered(false)}
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 16 }}
                className="@container relative -mt-1 block aspect-[2/3] w-[clamp(9.75rem,21vw,15rem)] cursor-pointer rounded-[1.1rem] text-left [transform-style:preserve-3d] focus-visible:rounded-[1.1rem]"
              >
                {/* FRONT */}
                <span
                  aria-hidden={flipped}
                  inert={flipped}
                  className={`card-face absolute inset-0 flex flex-col overflow-hidden rounded-[1.1rem] border-[2.5px] border-ink bg-paper shadow-hard-lg ${flipped ? "motion-reduce:opacity-0" : ""}`}
                >
                  <span className="relative flex items-center justify-between bg-ink px-[6cqw] py-[3.5cqw] font-mono text-[4.4cqw] uppercase tracking-[0.12em] text-paper">
                    <span>Explorer pass</span>
                    <span aria-hidden="true" className="h-[3.2cqw] w-[11cqw] rounded-full bg-paper" />
                  </span>
                  <span className="relative mx-[6cqw] mt-[5cqw] block aspect-[4/4.2] overflow-hidden rounded-[0.6rem] border-2 border-ink bg-paper-deep">
                    <Image
                      src="/images/rudradeep-id-photo.webp"
                      alt="Portrait of Rudradeep Roy wearing glasses"
                      fill
                      fetchPriority="high"
                      loading="eager"
                      sizes="(min-width: 1024px) 220px, 160px"
                      className="object-cover object-[52%_30%]"
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute right-[3cqw] top-[48%] grid size-[27cqw] rotate-[-14deg] place-items-center rounded-full border-[2px] border-dashed border-adventure bg-paper/85 text-center font-mono text-[3.6cqw] font-bold uppercase leading-tight text-adventure"
                  >
                    Cleared
                    <br />
                    for side
                    <br />
                    quests
                  </span>
                  <span className="mt-[4cqw] block px-[6cqw] font-display text-[9.6cqw] font-bold uppercase leading-[0.95] tracking-tight">
                    {front.name}
                  </span>
                  <span className="mt-[1.5cqw] block px-[6cqw] font-mono text-[4.4cqw] font-bold uppercase tracking-[0.06em] text-ink-soft">
                    {front.role}
                  </span>
                  <span className="mt-auto grid grid-cols-2 gap-[3cqw] border-t-2 border-dashed border-ink/40 px-[6cqw] pb-[5cqw] pt-[3.5cqw] font-mono text-[3.7cqw] uppercase leading-snug">
                    <span>
                      <span className="block text-ink-soft">Class</span>
                      <span className="block font-bold">{front.classification}</span>
                    </span>
                    <span>
                      <span className="block text-ink-soft">Status</span>
                      <span className="flex items-start gap-[1.5cqw] font-bold">
                        <span aria-hidden="true" className="mt-[1cqw] size-[3cqw] shrink-0 rounded-full border border-ink bg-forest" />
                        {front.status}
                      </span>
                    </span>
                  </span>
                </span>

                {/* BACK */}
                <span
                  aria-hidden={!flipped}
                  inert={!flipped}
                  className={`card-face absolute inset-0 flex flex-col overflow-hidden rounded-[1.1rem] border-[2.5px] border-ink bg-paper-deep shadow-hard-lg [transform:rotateY(180deg)] ${flipped ? "" : "motion-reduce:opacity-0"}`}
                >
                  <span aria-hidden="true" className="halftone-soft absolute inset-0" />
                  <span className="relative flex items-center justify-between bg-adventure px-[6cqw] py-[3.5cqw] font-mono text-[4.4cqw] font-bold uppercase tracking-[0.12em] text-ink">
                    <span>Character file</span>
                    <span aria-hidden="true" className="h-[3.2cqw] w-[11cqw] rounded-full bg-paper-deep" />
                  </span>
                  <span className="relative flex items-center gap-[4cqw] px-[6cqw] pt-[5cqw]">
                    <Image
                      src="/illustrations/mascot/happy.webp"
                      alt=""
                      width={196}
                      height={204}
                      sizes="70px"
                      className="size-[24cqw] shrink-0 rounded-full border-2 border-ink bg-paper object-cover"
                    />
                    <span className="font-display text-[8cqw] font-bold leading-none">
                      Player
                      <br />
                      profile
                    </span>
                  </span>
                  <span className="relative mt-[4cqw] flex flex-1 flex-col justify-around px-[6cqw] pb-[3cqw]">
                    {back.map((item) => (
                      <span key={item.label} className="block border-b border-dashed border-ink/35 pb-[1.5cqw]">
                        <span className="block font-mono text-[3.6cqw] uppercase tracking-[0.08em] text-ink-soft">
                          {item.label}
                        </span>
                        <span className="block text-[5.2cqw] font-semibold leading-tight">{item.value}</span>
                      </span>
                    ))}
                  </span>
                  <span className="relative flex items-center justify-center gap-[2cqw] bg-ink py-[3cqw] font-mono text-[3.6cqw] uppercase tracking-[0.1em] text-paper">
                    <RotateCw aria-hidden="true" className="size-[4cqw]" strokeWidth={2.5} />
                    Tap to flip back
                  </span>
                </span>

                <span className="sr-only">{flipped ? "Flip the card to see the front" : "Flip the card to see the back"}</span>
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      <p aria-live="polite" className="sr-only">
        {interacted ? (flipped ? "Showing the back of the ID card" : "Showing the front of the ID card") : ""}
      </p>
    </div>
  );
}
