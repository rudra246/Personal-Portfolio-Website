import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { sections } from "@/data/navigation";
import { CurrentYear } from "@/components/ui/current-year";

export function SiteFooter() {
  return (
    <footer className="border-t-[2.5px] border-ink bg-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:pl-24">
        <div>
          <p className="font-display text-3xl font-bold uppercase leading-none">{profile.name}</p>
          <p className="mt-2 font-mono text-sm uppercase tracking-[0.1em] text-ink-soft">{profile.role}</p>
          <p className="mt-5 max-w-sm text-ink-soft">
            Thanks for wandering through. The journey&apos;s still unfolding, so come back for the next chapter.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2 sm:grid-cols-3">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="inline-block py-1 font-medium text-ink-soft underline-offset-4 hover:text-ink hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t-2 border-dashed border-ink/30">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-8 lg:pl-24">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-soft">
            © <CurrentYear /> {profile.name} · {profile.creativeIdentity}
          </p>
          <a
            href="#home"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-ink bg-treasure px-4 font-semibold shadow-hard transition-transform hover:-translate-y-0.5"
          >
            <ArrowUp aria-hidden="true" className="size-4" strokeWidth={2.5} />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
