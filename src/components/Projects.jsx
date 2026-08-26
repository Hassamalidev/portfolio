import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projects, projectFilters } from "../data/content";
import { Container, Reveal, Section, SectionHead } from "./Primitives";

const FILTERS = ["All", ...projectFilters];

function Detail({ label, children }) {
  return (
    <div>
      <p className="label">{label}</p>
      <p className="mt-1.5 text-[13px] leading-relaxed" style={{ color: "var(--fg-muted)" }}>
        {children}
      </p>
    </div>
  );
}

/* Right-hand panel. On a laptop it scrolls inside itself rather than
   pushing the section past one screen. */
function Panel({ project }) {
  return (
    <AnimatePresence mode="wait">
      <motion.article
        key={project.title}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="card screen-scroll h-full p-6 lg:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="display text-3xl lg:text-4xl" style={{ color: "var(--accent)" }}>
              {project.title}
            </h3>
            <p className="label mt-2">
              {project.kind} · Live · {project.year}
            </p>
          </div>

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} in a new tab`}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg)]"
          >
            <ArrowUpRight size={16} />
          </a>
        </div>

        <p className="mt-5 text-[15px] leading-relaxed lg:text-base">{project.summary}</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Detail label="Problem">{project.problem}</Detail>
          <Detail label="Approach">{project.approach}</Detail>
          <Detail label="Outcome">{project.outcome}</Detail>
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-6 border-t pt-5">
          <div className="flex gap-8">
            {project.metrics.map((m) => (
              <div key={m.v}>
                <p className="display text-xl" style={{ color: "var(--accent)" }}>
                  {m.k}
                </p>
                <p className="label mt-0.5">{m.v}</p>
              </div>
            ))}
          </div>

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="ink-link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em]"
            style={{ color: "var(--accent)" }}
          >
            Open the live app <ArrowUpRight size={13} />
          </a>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-wide"
              style={{ color: "var(--fg-muted)" }}
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.article>
    </AnimatePresence>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(projects[0].title);

  const shown = filter === "All" ? projects : projects.filter((p) => p.kind === filter);

  /* Falls back on its own when a filter hides the selected project. */
  const active = shown.find((p) => p.title === selected) || shown[0] || projects[0];

  return (
    <Section id="work">
      <Container>
        <SectionHead
          index="01 / Work"
          title="Nine things, all live"
          lead="Every one links to a running deployment you can open right now. No mockups, no private repositories."
        />

        <Reveal className="mb-5 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const on = filter === f;
            const count =
              f === "All" ? projects.length : projects.filter((p) => p.kind === f).length;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-all duration-300"
                style={{
                  background: on ? "var(--fg)" : "transparent",
                  color: on ? "var(--bg)" : "var(--fg-muted)",
                  borderColor: on ? "var(--fg)" : "var(--line)",
                }}
              >
                {f}
                <span style={{ opacity: 0.55 }}> {count}</span>
              </button>
            );
          })}
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* The list */}
          <Reveal className="lg:col-span-5">
            <div className="border-t">
              {shown.map((project) => {
                const on = project.title === active.title;
                return (
                  <button
                    key={project.title}
                    onClick={() => setSelected(project.title)}
                    aria-current={on}
                    className="group flex w-full items-center gap-3 border-b py-2.5 text-left lg:py-2"
                  >
                    <span
                      className="h-6 w-0.5 shrink-0 rounded-full transition-all duration-300"
                      style={{
                        background: on ? "var(--accent)" : "transparent",
                      }}
                      aria-hidden="true"
                    />
                    <span className="label w-6 shrink-0">{project.index}</span>

                    <span
                      className="display flex-1 truncate text-lg transition-colors duration-300 lg:text-xl"
                      style={{ color: on ? "var(--accent)" : "inherit" }}
                    >
                      {project.title}
                    </span>

                    <span
                      className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] sm:block"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      {project.kind}
                    </span>

                    <ArrowRight
                      size={15}
                      className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                      style={{ opacity: on ? 1 : 0.35 }}
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* The detail */}
          <Reveal delay={120} className="lg:col-span-7">
            <Panel project={active} />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
