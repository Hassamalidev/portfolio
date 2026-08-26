import { marquee } from "../data/content";

export default function Marquee() {
  const run = [...marquee, ...marquee];

  return (
    <div
      className="marquee overflow-hidden border-y py-5"
      style={{ background: "var(--bg-raised)" }}
      aria-label="Technologies I work with"
    >
      <div className="marquee-track">
        {run.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-10 px-5 font-mono text-xs uppercase tracking-[0.2em]"
            style={{ color: "var(--fg-muted)" }}
          >
            {item}
            <span
              className="h-1 w-1 rounded-full"
              style={{ background: "var(--accent-bright)" }}
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
