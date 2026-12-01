import Image from "next/image";
import { sideQuests, type SideQuest } from "@/data/side-quests";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import { MangaPanel, Paw, Tape, Waves } from "@/components/ui/doodles";

/** Scrapbook placement per entry: span, tilt and backing colour vary so no two pages match. */
const layout: Record<string, string> = {
  court: "md:col-span-6 lg:col-span-5 md:-rotate-[1.5deg] bg-paper",
  water: "md:col-span-6 lg:col-span-3 md:rotate-[1.2deg] lg:mt-10 bg-paper-deep",
  music: "md:col-span-6 lg:col-span-4 md:rotate-[0.8deg] bg-paper",
  artist: "md:col-span-6 lg:col-span-3 md:-rotate-[1deg] bg-paper",
  anime: "md:col-span-4 lg:col-span-3 md:rotate-[1.4deg] lg:mt-8 bg-paper-deep",
  strength: "md:col-span-4 lg:col-span-3 md:-rotate-[0.8deg] bg-paper",
  "soft-spot": "md:col-span-4 lg:col-span-3 md:rotate-[1deg] lg:mt-6 bg-paper",
};

const doodles = { waves: Waves, panel: MangaPanel, paw: Paw };

function QuestArt({ quest }: { quest: SideQuest }) {
  if (quest.art.kind === "mascot") {
    return (
      <Image
        src={quest.art.src}
        alt={quest.art.alt}
        width={quest.art.width}
        height={quest.art.height}
        sizes="(min-width: 768px) 280px, 80vw"
        className="mx-auto h-44 w-auto max-w-full rounded-lg object-contain"
      />
    );
  }
  const Doodle = doodles[quest.art.doodle];
  return <Doodle className="mx-auto h-44 w-auto text-ink" />;
}

export function SideQuestsSection() {
  return (
    <SectionShell id="side-quests" labelledBy="side-quests-title" className="py-20 sm:py-28">
      <SectionHeading stop={6} label="Beyond design" id="side-quests-title">
        Side quests
      </SectionHeading>
      <p className="mt-5 max-w-[34rem] text-ink-soft">
        The person behind the profession. This never-ending pile of hobbies is how I found my way to UX design in
        the first place.
      </p>

      <ul className="mt-14 grid gap-8 md:grid-cols-12 md:gap-x-7 md:gap-y-10">
        {sideQuests.map((quest) => (
          <li
            key={quest.id}
            className={`relative rounded-[1.1rem] border-[2.5px] border-ink p-5 pt-7 shadow-hard transition-transform duration-200 hover:rotate-0 ${layout[quest.id]}`}
          >
            <Tape className="absolute -top-3 left-1/2 -translate-x-1/2 rotate-[-4deg]" />
            <QuestArt quest={quest} />
            <h3 className="mt-5 font-display text-[1.6rem] font-semibold leading-tight">{quest.title}</h3>
            <p className="mt-1 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-soft">
              {quest.interests.join(" · ")}
            </p>
            <p className="mt-3 text-ink-soft">{quest.note}</p>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
