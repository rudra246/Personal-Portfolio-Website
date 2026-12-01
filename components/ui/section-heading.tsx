import type { ReactNode } from "react";

type SectionHeadingProps = {
  stop: number;
  label: string;
  id: string;
  children: ReactNode;
  tone?: "ink" | "paper";
  className?: string;
};

/** Passport-style stop stamp + section h2. The stop number encodes the journey order. */
export function SectionHeading({ stop, label, id, children, tone = "ink", className = "" }: SectionHeadingProps) {
  const onDark = tone === "paper";
  return (
    <div className={className}>
      <p
        className={`inline-flex items-center gap-2 rounded-full border-2 border-dashed px-3 py-1 font-mono text-[0.72rem] uppercase tracking-[0.14em] ${
          onDark ? "border-paper/70 text-paper" : "border-ink/70 text-ink"
        }`}
      >
        <span aria-hidden="true" className="inline-block size-2 rounded-full bg-adventure" />
        Stop {String(stop).padStart(2, "0")} · {label}
      </p>
      <h2
        id={id}
        className={`mt-4 font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.01em] text-balance ${
          onDark ? "text-paper" : "text-ink"
        }`}
      >
        {children}
      </h2>
    </div>
  );
}
