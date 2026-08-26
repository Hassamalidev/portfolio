import { useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { profile } from "../data/content";
import { Container, Reveal } from "./Primitives";

const socials = [
  { label: "Upwork", href: profile.links.upwork },
  { label: "GitHub", href: profile.links.github },
  { label: "LinkedIn", href: profile.links.linkedin },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.links.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="screen screen-last relative overflow-hidden border-t py-20 md:py-24"
      style={{ background: "var(--fg)", color: "var(--bg)" }}
    >
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full opacity-30 blur-[130px]"
        style={{ background: "radial-gradient(circle, #6D8196 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <Container className="relative">
        <Reveal>
          <p
            className="font-mono text-[11px] uppercase tracking-[0.24em]"
            style={{ opacity: 0.6 }}
          >
            06 / Contact
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="display mt-6 text-[clamp(2.5rem,3.2vh+3.4vw,5.5rem)] leading-[0.95]">
            Got something
            <br />
            <span className="italic" style={{ color: "#8FA3B8" }}>
              that needs building?
            </span>
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed" style={{ opacity: 0.72 }}>
            Tell me what the workflow looks like today and what you wish it looked like.
            I will tell you honestly whether it is a week of work, a month, or something
            you should not build at all.
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={profile.links.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full px-7 py-4 font-mono text-[11px] uppercase tracking-[0.16em] transition-opacity duration-300 hover:opacity-90"
              style={{ background: "var(--bg)", color: "var(--fg)" }}
            >
              Hire me on Upwork
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border px-7 py-4 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-300"
              style={{ borderColor: "rgba(255,255,227,0.28)" }}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied" : profile.links.email}
            </button>
          </div>
        </Reveal>

        <Reveal delay={320}>
          <ul
            className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t pt-6 lg:mt-14"
            style={{ borderColor: "rgba(255,255,227,0.16)" }}
          >
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ink-link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em]"
                  style={{ opacity: 0.75 }}
                >
                  {social.label} <ArrowUpRight size={12} />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
