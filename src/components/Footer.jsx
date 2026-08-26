import { ArrowUp } from "lucide-react";
import { profile } from "../data/content";
import { Container } from "./Primitives";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-10">
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="label">
            © {year} {profile.name} · {profile.role}
          </p>

          <div className="flex items-center gap-8">
            <p className="label">Built with React &amp; too much coffee</p>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 hover:text-[var(--accent)]"
            >
              Top <ArrowUp size={12} />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
