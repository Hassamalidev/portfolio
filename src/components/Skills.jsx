import { skillGroups } from "../data/content";
import { Container, Reveal, Section, SectionHead } from "./Primitives";

export default function Skills() {
  return (
    <Section id="skills" style={{ background: "var(--bg-raised)" }}>
      <Container>
        <SectionHead
          index="03 / Stack"
          title="The toolkit"
          lead="Tools I reach for often enough to be quick in. I pick what suits the problem rather than what is fashionable this quarter."
        />

        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={(i % 3) * 80}>
              <div className="border-t pt-5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em]">
                  {group.title}
                </h3>
                <ul className="mt-3.5 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border px-3 py-1 text-[13px] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
