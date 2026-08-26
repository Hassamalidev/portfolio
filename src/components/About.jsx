import { GraduationCap, Globe, Clock } from "lucide-react";
import { profile, process } from "../data/content";
import { Container, Reveal, Section, SectionHead } from "./Primitives";

const facts = [
  { icon: GraduationCap, label: "Studying", value: "BS Artificial Intelligence" },
  { icon: Globe, label: "Based in", value: "Pakistan, GMT+5" },
  { icon: Clock, label: "Reply time", value: "Usually within 12 hours" },
];

export default function About() {
  return (
    <Section id="about">
      <Container>
        <SectionHead index="04 / About" title="How I work" />

        <div className="grid gap-10 md:grid-cols-12 lg:gap-14">
          <div className="md:col-span-6">
            <Reveal>
              <p className="display text-xl leading-[1.35] lg:text-2xl">
                I am a BS Artificial Intelligence student who got tired of models that
                only ever lived in a notebook.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div
                className="mt-5 space-y-3 text-sm leading-relaxed lg:text-[15px]"
                style={{ color: "var(--fg-muted)" }}
              >
                <p>
                  So I learned the rest of it: the API around the model, the scraper
                  that feeds it, the pipeline that keeps it fed, and the interface that
                  makes it worth paying for. That is the part most projects actually get
                  stuck on.
                </p>
                <p>
                  Most of my recent work has been agentic: LangGraph and CrewAI systems
                  that plan, call tools and recover from their own mistakes, plus n8n
                  automations for the plumbing between them. Before that, a lot of
                  classical ML and deep learning, which is still where I start whenever a
                  problem does not genuinely need an agent.
                </p>
                <p>
                  I am early in my freelance career and I treat that as a reason to be
                  more careful, not less. Clear scope, visible progress, and a handover
                  you could pass to another engineer without a phone call.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <dl className="mt-6 space-y-2.5 border-t pt-5">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-4">
                    <Icon size={16} style={{ color: "var(--accent)" }} />
                    <dt className="label w-24 shrink-0">{label}</dt>
                    <dd className="text-sm">{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Process */}
          <div className="md:col-span-5 md:col-start-8">
            <Reveal>
              <p className="label">The engagement</p>
            </Reveal>
            <div className="mt-4 space-y-px">
              {process.map((step, i) => (
                <Reveal key={step.step} delay={i * 90}>
                  <div className="group flex gap-5 border-t py-3.5">
                    <span
                      className="display text-xl transition-colors duration-500 group-hover:text-[var(--accent)]"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      {step.step}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-medium">{step.title}</h3>
                      <p
                        className="mt-1.5 text-[13px] leading-relaxed"
                        style={{ color: "var(--fg-muted)" }}
                      >
                        {step.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={400}>
              <a
                href={profile.links.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-link mt-6 inline-block font-mono text-[11px] uppercase tracking-[0.16em]"
                style={{ color: "var(--accent)" }}
              >
                Start a project →
              </a>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
