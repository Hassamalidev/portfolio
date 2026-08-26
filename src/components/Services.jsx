import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Check, ArrowLeft, ArrowRight } from "lucide-react";
import { services } from "../data/content";
import { Container, Reveal, Section, SectionHead } from "./Primitives";

/* Horizontal card track: arrows, pointer drag, native swipe, snap points. */
function useSweep() {
  const ref = useRef(null);
  const [state, setState] = useState({ canPrev: false, canNext: true, index: 0 });

  const stepWidth = () => {
    const track = ref.current;
    if (!track || !track.firstElementChild) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    return track.firstElementChild.getBoundingClientRect().width + gap;
  };

  const sync = useCallback(() => {
    const track = ref.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const step = stepWidth();
    setState({
      canPrev: track.scrollLeft > 4,
      canNext: track.scrollLeft < max - 4,
      index: step ? Math.round(track.scrollLeft / step) : 0,
    });
  }, []);

  /* Opens halfway along the strip, between cards three and four, so it is
     obvious the track runs in both directions. Held until first interaction. */
  const touched = useRef(false);

  const centre = useCallback(() => {
    const track = ref.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    if (max <= 0) return;
    const previous = track.style.scrollBehavior;
    track.style.scrollBehavior = "auto"; // no visible glide on first paint
    track.scrollLeft = max / 2;
    track.style.scrollBehavior = previous;
    sync();
  }, [sync]);

  useLayoutEffect(() => {
    centre();
    /* Card widths are viewport-relative, so settle again once layout has. */
    const frame = requestAnimationFrame(centre);
    return () => cancelAnimationFrame(frame);
  }, [centre]);

  useEffect(() => {
    const track = ref.current;
    if (!track) return;

    const onResize = () => (touched.current ? sync() : centre());

    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      track.removeEventListener("scroll", sync);
      window.removeEventListener("resize", onResize);
    };
  }, [sync, centre]);

  const step = (direction) => {
    const track = ref.current;
    if (!track) return;
    touched.current = true;
    track.scrollBy({ left: direction * stepWidth(), behavior: "smooth" });
  };

  /* Click-and-drag on desktop, where there is no swipe. */
  const drag = useRef({ active: false, startX: 0, startScroll: 0 });

  const onPointerDown = (event) => {
    touched.current = true;
    if (event.pointerType === "touch") return; // native scrolling is better
    const track = ref.current;
    drag.current = {
      active: true,
      startX: event.clientX,
      startScroll: track.scrollLeft,
    };
    track.classList.add("dragging");
  };

  const onPointerMove = (event) => {
    if (!drag.current.active) return;
    event.preventDefault();
    ref.current.scrollLeft =
      drag.current.startScroll - (event.clientX - drag.current.startX);
  };

  const endDrag = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    const track = ref.current;
    track.classList.remove("dragging");
    /* Re-snap to the nearest card now that snapping is back on. */
    const width = stepWidth();
    if (width) {
      track.scrollTo({
        left: Math.round(track.scrollLeft / width) * width,
        behavior: "smooth",
      });
    }
  };

  return {
    ref,
    ...state,
    step,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerLeave: endDrag,
      onPointerCancel: endDrag,
      onWheel: () => (touched.current = true),
      onTouchStart: () => (touched.current = true),
      onKeyDown: () => (touched.current = true),
    },
  };
}

function ServiceCard({ service }) {
  return (
    <article className="card flex w-[82vw] max-w-[360px] flex-none flex-col p-6 sm:w-[340px]">
      <div className="flex items-baseline justify-between">
        <span className="label">{service.index}</span>
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: "var(--accent-bright)" }}
          aria-hidden="true"
        />
      </div>

      <h3 className="display mt-4 text-2xl">{service.title}</h3>

      <p className="mt-3 text-[13px] leading-relaxed" style={{ color: "var(--fg-muted)" }}>
        {service.blurb}
      </p>

      <ul className="mt-4 space-y-2">
        {service.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-2.5 text-[13px]">
            <Check size={14} className="mt-1 shrink-0" style={{ color: "var(--accent)" }} />
            <span style={{ color: "var(--fg-muted)" }}>{bullet}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        <p className="label">You get</p>
        <p className="mt-1.5 text-[13px]">{service.deliverable}</p>
      </div>
    </article>
  );
}

export default function Services() {
  const sweep = useSweep();
  const current = Math.min(sweep.index + 1, services.length);

  return (
    <Section id="services">
      <Container>
        <SectionHead
          index="02 / Services"
          title="What you can hire me for"
          lead="Scoped engagements with a defined deliverable at the end of each one. If your problem sits between two of these, it probably still fits. Ask."
          aside={
            <div className="flex items-center gap-5">
              <span className="font-mono text-[11px] tracking-[0.16em]">
                {String(current).padStart(2, "0")}
                <span style={{ color: "var(--fg-muted)" }}>
                  {" "}
                  / {String(services.length).padStart(2, "0")}
                </span>
              </span>

              <div className="flex gap-2">
                <button
                  onClick={() => sweep.step(-1)}
                  disabled={!sweep.canPrev}
                  aria-label="Previous service"
                  className="sweep-btn grid h-11 w-11 place-items-center rounded-full border transition-colors duration-300 hover:enabled:border-[var(--accent)] hover:enabled:text-[var(--accent)]"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  onClick={() => sweep.step(1)}
                  disabled={!sweep.canNext}
                  aria-label="Next service"
                  className="sweep-btn grid h-11 w-11 place-items-center rounded-full border transition-colors duration-300 hover:enabled:border-[var(--accent)] hover:enabled:text-[var(--accent)]"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          }
        />
      </Container>

      {/* Full-bleed track: the cards run past the right edge on purpose. */}
      <Reveal>
        <div
          ref={sweep.ref}
          className="sweep items-stretch pb-2"
          role="region"
          aria-label="Services, scroll horizontally"
          tabIndex={0}
          {...sweep.handlers}
        >
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </Reveal>

      <Container>
        <div className="mt-6 flex items-center gap-4">
          <div className="h-px flex-1" style={{ background: "var(--line)" }}>
            <div
              className="h-px transition-all duration-300"
              style={{
                background: "var(--accent)",
                width: `${((sweep.index + 1) / services.length) * 100}%`,
              }}
            />
          </div>
          <span className="label hidden sm:block">Drag, swipe or use the arrows</span>
        </div>
      </Container>
    </Section>
  );
}
