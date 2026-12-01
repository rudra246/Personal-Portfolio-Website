import { aboutIntro, profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import { AboutStory } from "@/components/sections/about-story";
import { Sparkle } from "@/components/ui/doodles";

export function AboutSection() {
  return (
    <>
      <SectionShell id="about" labelledBy="about-title" className="pt-20 pb-16 sm:pt-28">
        <SectionHeading stop={2} label="Meet the main character" id="about-title">
          {aboutIntro.opener}
        </SectionHeading>

        <div className="mt-12">
          <AboutStory beats={aboutIntro.beats} />
        </div>

        <div className="mt-14 max-w-[38rem] space-y-4">
          <p className="font-display text-[1.6rem] font-semibold leading-snug sm:text-[1.85rem]">{aboutIntro.closing}</p>
          <p className="text-ink-soft">{aboutIntro.afterword}</p>
          <p className="pt-2 font-display text-xl font-semibold">
            <span className="scribble">{aboutIntro.question}</span>
          </p>
        </div>
      </SectionShell>

      {/* Tagline banner: the one place the life philosophy is shouted */}
      <div className="relative overflow-hidden border-y-[2.5px] border-ink bg-ink py-10 text-paper sm:py-14">
        <span aria-hidden="true" className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle_at_center,#f7f3e9_1.1px,transparent_1.5px)] [background-size:9px_9px]" />
        <figure className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:pl-24">
          <blockquote className="font-display text-[clamp(2rem,6vw,4.4rem)] font-bold uppercase leading-[0.95] tracking-[-0.01em]">
            <Sparkle className="mb-3 size-8 text-treasure" />
            &ldquo;{profile.tagline.line}&rdquo;
          </blockquote>
          <figcaption className="mt-5 flex flex-col gap-1 font-mono text-sm uppercase tracking-[0.12em] text-paper/75 sm:flex-row sm:gap-6">
            <span>— {profile.tagline.attribution}</span>
            <span className="normal-case tracking-normal text-paper/90">{profile.tagline.support}</span>
          </figcaption>
        </figure>
      </div>
    </>
  );
}
