import Image from "next/image";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import { Pin } from "@/components/ui/doodles";

/** Empty project slots drawn on the board. Purely decorative; no titles, no links. */
const slots = [
  "left-[4%] top-[9%] w-[21%] rotate-[-3deg]",
  "right-[5%] top-[7%] w-[19%] rotate-[2.5deg]",
  "left-[7%] bottom-[8%] w-[17%] rotate-[2deg]",
  "right-[3%] bottom-[10%] w-[22%] rotate-[-2deg]",
];

export function WorkSection() {
  return (
    <SectionShell id="work" labelledBy="work-title" className="py-20 sm:py-28">
      <SectionHeading stop={5} label="Project board" id="work-title">
        Selected work
      </SectionHeading>

      {projects.length === 0 ? (
        <div className="relative mt-12 overflow-hidden rounded-[1.5rem] border-[2.5px] border-ink bg-paper-deep shadow-hard-lg">
          <div aria-hidden="true" className="dot-grid absolute inset-0" />
          {/* Empty pinned slots, hidden on small screens to keep the message front and centre */}
          <div aria-hidden="true" className="absolute inset-0 hidden md:block">
            {slots.map((cls) => (
              <div key={cls} className={`absolute aspect-[4/3] rounded-lg border-2 border-dashed border-ink/35 bg-paper/40 ${cls}`}>
                <Pin className="absolute -top-3 left-1/2 size-6 -translate-x-1/2" />
              </div>
            ))}
          </div>

          <div className="relative mx-auto flex max-w-sm flex-col items-center px-6 py-14 text-center sm:py-20">
            <div className="relative">
              <Image
                src="/illustrations/mascot/thinking.webp"
                alt="Illustrated Rudra thinking, finger on chin"
                width={196}
                height={204}
                sizes="144px"
                className="size-36 rounded-full border-[2.5px] border-ink bg-paper object-cover shadow-hard"
              />
              <span aria-hidden="true" className="absolute -right-3 -top-1 rotate-12 rounded-md border-2 border-ink bg-treasure px-2 py-0.5 font-mono text-[0.7rem] font-bold uppercase">
                WIP
              </span>
            </div>
            <h3 className="mt-7 font-display text-[clamp(1.9rem,4vw,2.6rem)] font-semibold leading-tight">
              Something cool is cooking…
            </h3>
            <p className="mt-3 text-ink-soft">
              Real projects will be pinned to this board soon. Until then, the pins are waiting.
            </p>
            <p className="mt-6 rounded-full border-2 border-dashed border-ink/60 bg-paper px-4 py-1.5 font-mono text-[0.72rem] uppercase tracking-[0.14em]">
              Status · In progress
            </p>
          </div>
        </div>
      ) : null}
    </SectionShell>
  );
}
