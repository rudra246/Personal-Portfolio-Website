import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/ui/reveal";

const pouchStyle: Record<string, { tag: string; tilt: string }> = {
  ux: { tag: "bg-adventure", tilt: "lg:-rotate-1" },
  ui: { tag: "bg-dream", tilt: "lg:rotate-1 lg:mt-10" },
  tools: { tag: "bg-forest", tilt: "lg:-rotate-[0.6deg] lg:mt-4" },
};

export function SkillsSection() {
  return (
    <SectionShell id="skills" labelledBy="skills-title" className="py-20 sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading stop={4} label="Inventory" id="skills-title">
          Skills &amp; toolkit
        </SectionHeading>
        <p className="max-w-[22rem] text-ink-soft">
          Everything packed for the journey so far. No skill bars, no made-up percentages, just the gear.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-7">
        {skillGroups.map((group, i) => {
          const style = pouchStyle[group.id];
          return (
            <Reveal key={group.id} delay={i * 0.06}>
              <article
                aria-labelledby={`skills-${group.id}`}
                className={`relative rounded-[1.25rem] border-[2.5px] border-ink bg-paper pb-6 shadow-hard-lg ${style.tilt}`}
              >
                {/* Pouch flap */}
                <div className="relative rounded-t-[1rem] border-b-[2.5px] border-ink bg-paper-deep px-6 pb-4 pt-5">
                  <span aria-hidden="true" className="absolute -bottom-[9px] left-1/2 size-4 -translate-x-1/2 rounded-full border-[2.5px] border-ink bg-treasure" />
                  <p className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-soft">
                    <span aria-hidden="true" className={`size-3 rounded-sm border border-ink ${style.tag}`} />
                    {group.slot} · {group.items.length} items
                  </p>
                  <h3 id={`skills-${group.id}`} className="mt-1 font-display text-2xl font-semibold leading-tight">
                    {group.title}
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-2 px-6 pt-6">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border-2 border-ink bg-paper px-2.5 py-1 text-[0.95rem] font-medium leading-snug shadow-[2px_2px_0_0_#202020]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
