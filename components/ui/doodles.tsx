/** Original hand-drawn style SVG doodles. All decorative: hidden from assistive tech. */

type DoodleProps = { className?: string };

const stroke = {
  stroke: "currentColor",
  strokeWidth: 3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const line = { ...stroke, fill: "none" };

export function Sparkle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M20 3 C21 14 26 19 37 20 C26 21 21 26 20 37 C19 26 14 21 3 20 C14 19 19 14 20 3 Z" fill="currentColor" />
    </svg>
  );
}

export function Cloud({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden="true">
      <path
        d="M14 48 C4 48 4 34 15 33 C14 20 30 15 37 24 C41 9 64 7 69 22 C77 13 94 17 93 30 C106 28 112 46 98 48 Z"
        fill="var(--color-paper)"
        {...stroke}
        strokeWidth={2.5}
      />
    </svg>
  );
}

export function CurlyArrow({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 120 70" className={className} aria-hidden="true">
      <path d="M6 14 C 30 2, 56 10, 52 30 C 49 44, 30 42, 36 30 C 44 14, 82 20, 108 56" {...line} />
      <path d="M94 54 L 109 58 L 110 42" {...line} />
    </svg>
  );
}

export function Compass({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <circle cx="40" cy="40" r="30" {...line} strokeWidth={2.5} />
      <circle cx="40" cy="40" r="23" {...line} strokeWidth={1.5} strokeDasharray="2 5" />
      <path d="M40 17 L46 40 L40 63 L34 40 Z" fill="var(--color-paper)" {...stroke} strokeWidth={2.5} />
      <path d="M40 17 L46 40 L34 40 Z" fill="var(--color-adventure)" />
      <text x="40" y="9" textAnchor="middle" fontSize="9" fontFamily="var(--font-space-mono)" fill="currentColor">
        N
      </text>
    </svg>
  );
}

export function Waves({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <circle cx="150" cy="38" r="18" fill="var(--color-treasure)" stroke="currentColor" strokeWidth="2.5" />
      {[62, 88, 114].map((y, i) => (
        <path
          key={y}
          d={`M10 ${y} q 15 -12 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0`}
          {...line}
          stroke={i === 1 ? "var(--color-dream)" : "currentColor"}
        />
      ))}
      <path d="M58 52 q 10 -16 24 -6" {...line} strokeWidth={2.5} />
      <circle cx="56" cy="44" r="6" fill="var(--color-paper)" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function MangaPanel({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <rect x="10" y="10" width="86" height="130" fill="var(--color-paper)" {...stroke} />
      <rect x="104" y="10" width="86" height="60" fill="var(--color-dream)" {...stroke} />
      <rect x="104" y="78" width="86" height="62" fill="var(--color-paper)" {...stroke} />
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M53 75 L ${53 + Math.cos((i / 9) * Math.PI * 2) * 38} ${75 + Math.sin((i / 9) * Math.PI * 2) * 58}`} {...line} strokeWidth={1.5} />
      ))}
      <path d="M118 100 h 58 a 8 8 0 0 1 8 8 v 10 a 8 8 0 0 1 -8 8 h -38 l -10 9 l 2 -9 h -12 a 8 8 0 0 1 -8 -8 v -10 a 8 8 0 0 1 8 -8 z" fill="#fff" {...stroke} strokeWidth={2} />
      <path d="M126 113 h 40" {...line} strokeWidth={2} />
      <path d="M140 26 l 6 14 l 14 2 l -10 10 l 3 14" {...line} strokeWidth={2} />
    </svg>
  );
}

export function Paw({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <g transform="rotate(-12 100 80)">
        <ellipse cx="100" cy="98" rx="32" ry="26" fill="var(--color-treasure)" {...stroke} />
        <ellipse cx="62" cy="62" rx="12" ry="15" fill="var(--color-paper)" {...stroke} />
        <ellipse cx="88" cy="44" rx="12" ry="16" fill="var(--color-paper)" {...stroke} />
        <ellipse cx="116" cy="44" rx="12" ry="16" fill="var(--color-paper)" {...stroke} />
        <ellipse cx="140" cy="62" rx="12" ry="15" fill="var(--color-paper)" {...stroke} />
      </g>
      <path d="M160 116 c -6 -10 6 -16 10 -8 c 4 -8 16 -2 10 8 l -10 10 z" fill="var(--color-adventure)" {...stroke} strokeWidth={2} />
    </svg>
  );
}

export function Pin({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="9" r="7" fill="var(--color-adventure)" stroke="var(--color-ink)" strokeWidth="2" />
      <circle cx="9.5" cy="7" r="2" fill="#fff" opacity="0.7" />
    </svg>
  );
}

export function Tape({ className }: DoodleProps) {
  return (
    <span
      aria-hidden="true"
      className={`block h-6 w-20 bg-treasure/70 [clip-path:polygon(3%_0,100%_6%,97%_100%,0_92%)] ${className ?? ""}`}
    />
  );
}
