import Image from "next/image";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import { Compass, Sparkle } from "@/components/ui/doodles";

const buttonBase =
  "inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-paper px-5 font-semibold transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5";

export function ContactSection() {
  const { email, linkedin, resumeUrl } = profile.contact;
  const hasLinks = Boolean(email || linkedin || resumeUrl);

  return (
    <div className="bg-ink text-paper">
      <SectionShell id="contact" labelledBy="contact-title" dark className="py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div>
            <SectionHeading stop={7} label="Next adventure" id="contact-title" tone="paper">
              What&apos;s our next adventure?
            </SectionHeading>
            <p className="mt-6 max-w-[32rem] text-[1.15rem] leading-relaxed text-paper/85">
              Got a role, an idea or an everyday problem that deserves a better experience? I&apos;m always up for the
              next quest. Let&apos;s make something meaningful.
            </p>

            {hasLinks ? (
              <ul className="mt-9 flex flex-wrap gap-4">
                {email && (
                  <li>
                    <a href={`mailto:${email}`} className={`${buttonBase} bg-adventure text-ink shadow-[4px_4px_0_0_#f7f3e9]`}>
                      <Mail aria-hidden="true" className="size-5" strokeWidth={2.25} />
                      Start a conversation
                    </a>
                  </li>
                )}
                {linkedin && (
                  <li>
                    <a href={linkedin} target="_blank" rel="noopener noreferrer" className={`${buttonBase} bg-ink text-paper`}>
                      LinkedIn
                      <ArrowUpRight aria-hidden="true" className="size-5" strokeWidth={2.25} />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                )}
                {resumeUrl && (
                  <li>
                    <a href={resumeUrl} download className={`${buttonBase} bg-ink text-paper`}>
                      <Download aria-hidden="true" className="size-5" strokeWidth={2.25} />
                      Download résumé
                    </a>
                  </li>
                )}
              </ul>
            ) : (
              <p className="mt-9 inline-flex items-center gap-3 rounded-xl border-2 border-dashed border-paper/50 px-4 py-3 font-mono text-[0.78rem] uppercase tracking-[0.12em] text-paper/85">
                <Compass className="size-7 shrink-0 text-paper" />
                Contact links are being added to the map. Check back soon.
              </p>
            )}
          </div>

          <figure className="relative mx-auto w-fit lg:mr-6">
            <Sparkle className="absolute -left-6 top-6 size-8 text-treasure" />
            <Sparkle className="absolute -right-4 bottom-24 size-5 text-dream" />
            <div className="mx-auto w-fit rotate-2 overflow-hidden rounded-[1.25rem] border-[2.5px] border-paper bg-paper shadow-[7px_7px_0_0_#e85b4a]">
              <Image
                src="/illustrations/mascot/explorer.webp"
                alt="Illustrated Rudra with a backpack, looking towards the next adventure"
                width={204}
                height={524}
                sizes="(min-width: 1024px) 300px, 70vw"
                className="block h-[24rem] w-auto sm:h-[28rem]"
              />
            </div>
            <figcaption className="mx-auto mt-4 max-w-[15rem] text-center font-mono text-[0.72rem] uppercase tracking-[0.14em] text-paper/70">
              Backpack packed. Ready when you are.
            </figcaption>
          </figure>
        </div>
      </SectionShell>
    </div>
  );
}
