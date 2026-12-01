import type { ReactNode } from "react";

type SectionShellProps = {
  id: string;
  labelledBy: string;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** Draw the map route segment down the left gutter (desktop). */
  route?: boolean;
  dark?: boolean;
};

/**
 * Shared section wrapper: consistent width, gutter and the dashed map route that
 * links every stop of the journey on large screens.
 */
export function SectionShell({
  id,
  labelledBy,
  children,
  className = "",
  innerClassName = "",
  route = true,
  dark = false,
}: SectionShellProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative ${className}`}>
      <div className={`relative mx-auto max-w-6xl px-5 sm:px-8 lg:pl-24 ${innerClassName}`}>
        {route && (
          <>
            <span
              aria-hidden="true"
              className={`absolute bottom-0 left-10 top-0 hidden border-l-[2.5px] border-dashed lg:block ${
                dark ? "border-paper/40" : "border-adventure/70"
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute left-[2.05rem] top-[0.35rem] hidden size-5 rounded-full border-[2.5px] lg:block ${
                dark ? "border-paper bg-adventure" : "border-ink bg-adventure"
              }`}
            />
          </>
        )}
        {children}
      </div>
    </section>
  );
}
