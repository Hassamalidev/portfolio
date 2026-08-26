import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun, ArrowUpRight } from "lucide-react";
import { profile } from "../data/content";
import { useActiveSection, useScrollProgress } from "../hooks";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Stack" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const IDS = LINKS.map((l) => l.id);

export default function Nav({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(IDS);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? "color-mix(in srgb, var(--bg) 86%, transparent)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
      }}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 md:px-10">
        <a href="#top" className="group flex items-center gap-3">
          <span
            className="grid h-8 w-8 place-items-center rounded-full font-mono text-[11px] font-medium transition-transform duration-500 group-hover:rotate-[20deg]"
            style={{ background: "var(--accent)", color: "#FFFFE3" }}
          >
            HA
          </span>
          <span className="hidden font-mono text-xs tracking-[0.18em] uppercase sm:block">
            {profile.name}
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="ink-link font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-300"
              style={{ color: active === link.id ? "var(--fg)" : "var(--fg-muted)" }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="grid h-9 w-9 place-items-center rounded-full border transition-colors duration-300 hover:border-[var(--accent)]"
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <a
            href={profile.links.upwork}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-opacity duration-300 hover:opacity-85 sm:inline-flex"
            style={{ background: "var(--fg)", color: "var(--bg)" }}
          >
            Hire me <ArrowUpRight size={13} />
          </a>

          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="grid h-9 w-9 place-items-center rounded-full border md:hidden"
          >
            <Menu size={16} />
          </button>
        </div>
      </div>

      <div
        className="h-px origin-left transition-transform duration-150"
        style={{ background: "var(--accent)", transform: `scaleX(${progress})` }}
      />

      {/* Mobile sheet */}
      <div
        className="fixed inset-0 z-50 flex flex-col md:hidden"
        style={{
          background: "var(--bg)",
          transform: open ? "translateY(0)" : "translateY(-100%)",
          visibility: open ? "visible" : "hidden",
          /* hold visibility until the slide-out finishes */
          transition: `transform 0.5s var(--ease-ink), visibility 0s linear ${
            open ? "0s" : "0.5s"
          }`,
        }}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <span className="font-mono text-xs uppercase tracking-[0.18em]">Menu</span>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="grid h-9 w-9 place-items-center rounded-full border"
          >
            <X size={16} />
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-2 px-6">
          {LINKS.map((link, i) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className="display flex items-baseline gap-4 border-b py-4 text-4xl"
            >
              <span className="label">{String(i + 1).padStart(2, "0")}</span>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="px-6 pb-10">
          <a
            href={profile.links.upwork}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full py-4 font-mono text-xs uppercase tracking-[0.16em]"
            style={{ background: "var(--fg)", color: "var(--bg)" }}
          >
            Hire me on Upwork <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}
