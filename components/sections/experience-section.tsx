import { internshipSummary, internships, learning, type ExperienceEntry } from "@/data/experience";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/ui/reveal";

function QuestEntry({ entry, index, marker }: { entry: ExperienceEntry; index: number; marker: string }) {
  return (
    <li className="relative pb-10 pl-10 last:pb-0">
      <span
        aria-hidden="true"
        className="absolute left-0 top-1 grid size-7 place-items-center rounded-full border-[2.5px] border-ink bg-treasure font-mono text-[0.7rem] font-bold"
      >
        {index}
      </span>
      <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-soft">
        {marker}
        {entry.period ? ` · ${entry.period}` : ""}
      </p>
      <h4 className="mt-1 font-display text-[1.7rem] font-semibold leading-tight">{entry.organisation}</h4>
      <p className="mt-1 font-medium">{entry.label}</p>
      {entry.details && (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-soft">
          {entry.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function ExperienceSection() {
  return (
    <SectionShell id="experience" labelledBy="experience-title" className="py-20 sm:py-28">
      <SectionHeading stop={3} label="Quest log" id="experience-title">
        The journey so far
      </SectionHeading>
      <p className="mt-5 max-w-[34rem] text-ink-soft">
        Two startup internships and a six-month mentorship: the arcs where curiosity turned into real practice.
      </p>

      <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <Reveal>
          <article className="relative h-full rounded-[1.25rem] border-[2.5px] border-ink bg-paper p-6 shadow-hard-lg sm:p-8">
            <header className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-dashed border-ink/40 pb-4">
              <h3 className="font-display text-2xl font-semibold">Internship route</h3>
              <p className="rounded-full bg-ink px-3 py-1 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-paper">
                ≈ 8 months combined
              </p>
            </header>
            <ol className="relative mt-7 before:absolute before:bottom-3 before:left-[13px] before:top-3 before:border-l-[2.5px] before:border-dashed before:border-adventure">
              {internships.map((entry, i) => (
                <QuestEntry key={entry.organisation} entry={entry} index={i + 1} marker={`Chapter ${i + 1}`} />
              ))}
            </ol>
            <p className="mt-7 font-mono text-xs uppercase tracking-[0.1em] text-ink-soft">{internshipSummary}</p>
          </article>
        </Reveal>

        <Reveal delay={0.08}>
          <article className="relative h-full overflow-hidden rounded-[1.25rem] border-[2.5px] border-ink bg-paper-deep p-6 sm:p-8">
            <span aria-hidden="true" className="halftone-soft absolute inset-0" />
            <div className="relative">
              <header className="border-b-2 border-dashed border-ink/40 pb-4">
                <h3 className="font-display text-2xl font-semibold">Training arc</h3>
              </header>
              <ol className="mt-7">
                {learning.map((entry, i) => (
                  <QuestEntry key={entry.organisation} entry={entry} index={i + 1} marker="Mentorship" />
                ))}
              </ol>
              <p className="mt-8 inline-flex rotate-[-2deg] items-center gap-2 rounded-md border-2 border-dashed border-forest px-3 py-1.5 font-mono text-[0.72rem] font-bold uppercase tracking-[0.12em] text-ink">
                <span aria-hidden="true" className="size-2 rounded-full bg-forest" />
                Arc completed
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </SectionShell>
  );
}
