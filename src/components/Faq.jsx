import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "../data/content";
import { Container, Reveal, Section, SectionHead } from "./Primitives";

export default function Faq() {
  const [open, setOpen] = useState(null);

  return (
    <Section id="faq">
      <Container>
        <div className="grid gap-8 md:grid-cols-12 lg:gap-14">
          <div className="md:col-span-4">
            <SectionHead index="05 / FAQ" title="Before you ask" />
          </div>

          <div className="md:col-span-7 md:col-start-6">
            {faqs.map((faq, i) => (
              <Reveal key={faq.q} delay={i * 70}>
                <div className="border-b">
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    aria-expanded={open === i}
                    className="flex w-full items-start justify-between gap-6 py-4 text-left lg:py-5"
                  >
                    <span className="text-base md:text-lg">{faq.q}</span>
                    <Plus
                      size={17}
                      strokeWidth={1.5}
                      className="mt-1 shrink-0 transition-transform duration-500"
                      style={{ transform: open === i ? "rotate(45deg)" : "none" }}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p
                          className="max-w-xl pb-5 text-sm leading-relaxed"
                          style={{ color: "var(--fg-muted)" }}
                        >
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
