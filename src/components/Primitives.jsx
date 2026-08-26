import { useReveal } from "../hooks";

export function Container({ className = "", children }) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-6 md:px-10 ${className}`}>
      {children}
    </div>
  );
}

export function Reveal({ delay = 0, className = "", as: Tag = "div", children }) {
  const [ref, shown] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/* `screen` sizes the section to one viewport on laptops and up; below
   that the class does nothing and the section flows naturally. */
export function Section({ id, className = "", style, children }) {
  return (
    <section
      id={id}
      className={`screen border-t py-20 md:py-24 ${className}`}
      style={style}
    >
      {children}
    </section>
  );
}

export function SectionHead({ index, title, lead, aside }) {
  return (
    <div className="mb-8 lg:mb-10 lg:flex lg:items-end lg:justify-between lg:gap-12">
      <div className="min-w-0">
        <Reveal className="flex items-center gap-4">
          <span className="label">{index}</span>
          <span className="rule w-12" />
        </Reveal>
        <Reveal delay={80}>
          <h2 className="display display-section mt-4">{title}</h2>
        </Reveal>
        {lead && (
          <Reveal delay={160}>
            <p
              className="mt-4 max-w-2xl text-[15px] leading-relaxed lg:text-base"
              style={{ color: "var(--fg-muted)" }}
            >
              {lead}
            </p>
          </Reveal>
        )}
      </div>

      {aside && (
        <Reveal delay={200} className="mt-6 shrink-0 lg:mt-0">
          {aside}
        </Reveal>
      )}
    </div>
  );
}

export function Pill({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] tracking-wide ${className}`}
      style={{ color: "var(--fg-muted)" }}
    >
      {children}
    </span>
  );
}
