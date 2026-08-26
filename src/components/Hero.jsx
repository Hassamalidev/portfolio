import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { profile, stats } from "../data/content";
import { Container } from "./Primitives";
import Portrait from "./Portrait";
import Marquee from "./Marquee";

const rise = {
  hidden: { opacity: 0, y: 26 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.12 * i, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  }),
};

/* Two soft washes of slate, the way ink bleeds into wet paper. */
function InkWash() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute -right-32 -top-24 h-[34rem] w-[34rem] rounded-full opacity-45 blur-[110px]"
        style={{ background: "radial-gradient(circle, #6D8196 0%, transparent 68%)" }}
      />
      <div
        className="absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full opacity-35 blur-[120px]"
        style={{ background: "radial-gradient(circle, #CBCBCB 0%, transparent 70%)" }}
      />
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col pt-28 lg:pt-20">
      <InkWash />

      <Container className="relative flex flex-1 flex-col justify-center py-6 lg:py-4">
        {/* Name */}
        <motion.p
          variants={rise}
          initial="hidden"
          animate="show"
          custom={0}
          className="font-mono text-xs uppercase tracking-[0.3em]"
          style={{ color: "var(--fg-muted)" }}
        >
          {profile.name} · {profile.role}
        </motion.p>

        <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Headline, summary, actions */}
          <div className="lg:col-span-8">
            <h1 className="display display-hero leading-[0.92]">
              <motion.span
                variants={rise}
                initial="hidden"
                animate="show"
                custom={1}
                className="block"
              >
                {profile.tagline[0]}
              </motion.span>
              <motion.span
                variants={rise}
                initial="hidden"
                animate="show"
                custom={2}
                className="block italic"
                style={{ color: "var(--accent)" }}
              >
                {profile.tagline[1]}
              </motion.span>
            </h1>

            <motion.p
              variants={rise}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-6 max-w-xl text-[15px] leading-relaxed lg:mt-7"
              style={{ color: "var(--fg-muted)" }}
            >
              {profile.summary}
            </motion.p>

            <motion.div
              variants={rise}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-6 flex flex-wrap items-center gap-3 lg:mt-7"
            >
              <a
                href={profile.links.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-opacity duration-300 hover:opacity-85"
                style={{ background: "var(--fg)", color: "var(--bg)" }}
              >
                Hire me on Upwork
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 hover:border-[var(--accent)]"
              >
                See the work
              </a>
            </motion.div>
          </div>

          {/* Portrait */}
          <motion.div
            variants={rise}
            initial="hidden"
            animate="show"
            custom={2}
            className="lg:col-span-4"
          >
            <Portrait />
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.dl
          variants={rise}
          initial="hidden"
          animate="show"
          custom={5}
          className="mt-8 grid grid-cols-2 gap-px border-t pt-5 sm:grid-cols-4 lg:mt-10 lg:pt-6"
        >
          {stats.map((s) => (
            <div key={s.label} className="pr-6">
              <dt className="display text-2xl lg:text-3xl">{s.value}</dt>
              <dd className="label mt-1.5">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </Container>

      <div className="relative mt-auto">
        <Marquee />
      </div>

      <a
        href="#work"
        aria-label="Scroll to work"
        className="absolute bottom-16 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <ArrowDown size={16} className="animate-bounce" style={{ color: "var(--fg-muted)" }} />
      </a>
    </section>
  );
}
