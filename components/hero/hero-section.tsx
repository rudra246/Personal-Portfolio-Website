import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { heroIntro, profile } from "@/data/profile";
import { HangingIdCard } from "@/components/hero/hanging-id-card";
import { Cloud, CurlyArrow, Sparkle } from "@/components/ui/doodles";

export function HeroSection() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-x-clip">
      <div className="relative mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] px-5 pb-16 sm:px-8 lg:min-h-[max(44rem,100svh)] lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pl-24">
        {/* Desktop route line starts at the hero's scroll cue */}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-10 top-[78%] hidden border-l-[2.5px] border-dashed border-adventure/70 lg:block"
        />

        {/* ── Stage: card + illustrated twin. First on mobile, right column on desktop ── */}
        <div className="relative order-first h-[21.5rem] sm:h-[25rem] lg:order-last lg:col-span-5 lg:h-auto">
          <Cloud className="absolute right-[-2rem] top-[5.5rem] w-28 text-ink lg:right-[-3rem] lg:top-[8rem] lg:w-36" />
          <Cloud className="absolute bottom-[1rem] left-[-1.5rem] hidden w-24 text-ink lg:bottom-[22%] lg:left-[-1rem] lg:block" />

          {/* Illustrated twin in a manga panel: same chin-on-hand pose as the real photo */}
          <figure className="intro-rise absolute left-0 top-[6.25rem] w-[46%] max-w-[17rem] -rotate-3 sm:left-[4%] lg:left-auto lg:right-0 lg:top-[11rem] lg:w-[72%] lg:rotate-2 [--d:250ms]">
            <div className="overflow-hidden rounded-[0.9rem] border-[2.5px] border-ink bg-paper shadow-hard-lg">
              <Image
                src="/illustrations/mascot/portrait.webp"
                alt="Illustrated anime version of Rudradeep, resting his chin on his hand and smiling"
                width={330}
                height={400}
                sizes="(min-width: 1024px) 270px, 45vw"
                loading="eager"
                className="block h-auto w-full"
              />
            </div>
            <figcaption className="mt-2 hidden text-right font-mono lg:block text-[0.7rem] uppercase tracking-[0.12em] text-ink-soft">
              Fig. 1 · Main character, illustrated
            </figcaption>
          </figure>

          {/* Speech bubble hint pointing at the card */}
          <div className="intro-rise absolute hidden lg:right-[1rem] lg:top-[37rem] lg:block [--d:1100ms]">
            <p className="relative rounded-2xl border-2 border-ink bg-paper px-4 py-2 font-display text-lg font-semibold shadow-hard">
              Psst, my ID card flips.
            </p>
            <CurlyArrow className="absolute -left-24 -top-10 w-24 -scale-x-100 rotate-[200deg] text-ink" />
          </div>

          <HangingIdCard lanyard={86} className="absolute right-[4%] top-0 z-10 sm:right-[14%] lg:hidden" />
          <HangingIdCard lanyard={150} className="absolute left-[-1.5rem] top-0 z-10 hidden lg:block" />
        </div>

        {/* ── Copy column ── */}
        <div className="relative pt-4 lg:col-span-7 lg:flex lg:flex-col lg:justify-center lg:pt-28">
          <p className="intro-rise inline-flex w-fit items-center gap-2 rounded-full border-2 border-dashed border-ink/70 px-3 py-1 font-mono text-[0.72rem] uppercase tracking-[0.14em]">
            <span aria-hidden="true" className="inline-block size-2 rounded-full bg-adventure" />
            Stop 01 · The adventure begins
          </p>

          <p className="intro-rise mt-6 font-display text-[clamp(1.5rem,3vw,2.1rem)] font-medium leading-none text-ink-soft [--d:80ms]">
            {heroIntro.greeting}
          </p>
          <h1
            id="hero-title"
            className="intro-rise relative mt-1 font-display text-[clamp(2.9rem,13.5vw,4.6rem)] sm:text-[clamp(4.4rem,9vw,5.4rem)] xl:text-[6rem] font-bold uppercase leading-[0.86] tracking-[-0.02em] [--d:140ms]"
          >
            <span className="manga-title block" data-text="Rudradeep">
              Rudradeep
            </span>
            <span className="manga-title block" data-text="Roy!">
              Roy!
            </span>
            <Sparkle className="absolute -top-3 left-[min(76vw,33rem)] size-8 text-treasure [filter:drop-shadow(1.5px_1.5px_0_#202020)] lg:size-10" />
          </h1>

          <p className="intro-rise mt-5 inline-flex w-fit items-center gap-3 rounded-lg bg-ink px-3 py-1.5 font-mono text-sm font-bold uppercase tracking-[0.1em] text-paper [--d:220ms]">
            {profile.role}
          </p>

          <div className="intro-rise mt-7 max-w-[36rem] space-y-4 [--d:320ms]">
            <p className="text-[1.2rem] font-medium leading-snug sm:text-[1.3rem]">{heroIntro.lead}</p>
            <p className="text-ink-soft">{heroIntro.body}</p>
          </div>

          <div className="intro-rise mt-9 flex flex-wrap items-center gap-4 [--d:420ms]">
            <a
              href="#about"
              className="group inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-ink bg-adventure px-6 text-[1.05rem] font-semibold text-ink shadow-hard transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#202020] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_0_#202020]"
            >
              Explore my world
              <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-0.5" strokeWidth={2.25} />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center rounded-xl border-2 border-ink bg-paper px-6 text-[1.05rem] font-semibold shadow-hard transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#202020] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_0_#202020]"
            >
              Let&apos;s connect
            </a>
          </div>

          <p className="intro-rise mt-8 font-display text-lg font-medium [--d:520ms]">
            <span className="scribble">{heroIntro.signoff}</span>
          </p>

          <a
            href="#about"
            className="mt-12 inline-flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-soft hover:text-ink lg:mt-auto lg:pt-12"
          >
            <ArrowDown aria-hidden="true" className="size-4" strokeWidth={2.25} />
            Scroll to start the journey
          </a>
        </div>
      </div>
    </section>
  );
}
