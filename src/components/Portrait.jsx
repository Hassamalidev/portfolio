import { useState } from "react";
import { profile } from "../data/content";
import Avatar from "./Avatar";

/* Head-and-shoulders portrait in an arch crop, washed toward the slate
   accent and restored to full colour on hover. Falls back to a monogram
   if public/portrait.jpg has not been added yet. */
export default function Portrait() {
  /* The drawn avatar carries the hero until a real photo is dropped in.
     Set profile.useAvatar = true to keep the illustration permanently. */
  const [failed, setFailed] = useState(false);
  const showPhoto = Boolean(profile.portrait) && !profile.useAvatar && !failed;

  return (
    <div className="portrait-frame relative mx-auto w-full max-w-[290px] lg:mx-0">
      {/* Offset outline, like a second impression of the same block */}
      <div
        className="pointer-events-none absolute -bottom-3 -right-3 top-3 left-3 rounded-t-full rounded-b-2xl border"
        style={{ borderColor: "var(--accent-bright)", opacity: 0.4 }}
        aria-hidden="true"
      />

      <div
        className="group relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-2xl border"
        style={{ background: "var(--bg-raised)" }}
      >
        {showPhoto ? (
          <img
            src={profile.portrait}
            alt={`${profile.name}, ${profile.role}`}
            width="800"
            height="1067"
            loading="eager"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-[1.03]"
            style={{ filter: "grayscale(0.4) contrast(1.04)" }}
            onMouseEnter={(e) => (e.currentTarget.style.filter = "grayscale(0) contrast(1)")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.filter = "grayscale(0.4) contrast(1.04)")
            }
          />
        ) : (
          <Avatar className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
        )}

        {/* Slate wash: ties the photograph to the rest of the palette */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-700 group-hover:opacity-0"
          style={{
            background:
              "linear-gradient(to top, rgba(109,129,150,0.32) 0%, rgba(109,129,150,0.06) 45%, transparent 75%)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Caption rule */}
      <div className="mt-4 flex items-center gap-3">
        <span className="rule flex-1" />
        <span className="label whitespace-nowrap">Est. 2025 · Freelance</span>
      </div>
    </div>
  );
}
