/* Hand-drawn vector portrait, keyed to the ink-wash palette.
   A stylised likeness (tall wavy hair, heavy straight brows, moustache
   and light jaw stubble), not a photograph. Drop public/portrait.jpg in
   and the real photo takes over automatically.

   NOTE: this is the version that worked. Later attempts widened the face,
   enlarged the hair and thickened the moustache to make the features read
   more strongly, and every one of them turned into a caricature. If you
   are tempted to make something bigger here, do not.

   Geometry, so edits stay in proportion (viewBox 300 x 400):
     hair crown  62      face top    96      brows      146-160
     eyes        167     ears cy     178     nose base  206
     moustache   209-224 mouth       229     chin       259
     neck    246-300     shoulders   from 296                        */
export default function Avatar({ className = "" }) {
  return (
    <svg
      viewBox="0 0 300 400"
      className={className}
      role="img"
      aria-label="Illustrated portrait of Hassam Ali"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="av-bg" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#FFFFE3" />
          <stop offset="100%" stopColor="#DFE2DC" />
        </linearGradient>

        <linearGradient id="av-skin" x1="0.3" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor="#E8C29B" />
          <stop offset="55%" stopColor="#D8A87C" />
          <stop offset="100%" stopColor="#BE8A61" />
        </linearGradient>

        <linearGradient id="av-hair" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#42382F" />
          <stop offset="45%" stopColor="#2A231D" />
          <stop offset="100%" stopColor="#171310" />
        </linearGradient>

        <linearGradient id="av-shirt" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#7C90A5" />
          <stop offset="100%" stopColor="#54677C" />
        </linearGradient>

        <radialGradient id="av-glow" cx="0.5" cy="0.3" r="0.62">
          <stop offset="0%" stopColor="#6D8196" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#6D8196" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ground */}
      <rect width="300" height="400" fill="url(#av-bg)" />
      <rect width="300" height="400" fill="url(#av-glow)" />

      {/* Neck */}
      <path d="M126 246h48v54c0 12-48 12-48 0v-54z" fill="url(#av-skin)" />
      <path d="M126 246h48v18c-13 12-35 12-48 0v-18z" fill="#A9764E" opacity="0.4" />

      {/* Shoulders and collar */}
      <path
        d="M150 296c46 0 84 26 96 62 4 12 6 30 6 42H48c0-12 2-30 6-42 12-36 50-62 96-62z"
        fill="url(#av-shirt)"
      />
      <path
        d="M128 298c8 13 14 20 22 20s14-7 22-20l-8-4c-5 9-9 13-14 13s-9-4-14-13l-8 4z"
        fill="#3E4E60"
        opacity="0.55"
      />

      {/* Ears */}
      <ellipse cx="93" cy="178" rx="9" ry="16" fill="url(#av-skin)" />
      <ellipse cx="207" cy="178" rx="9" ry="16" fill="url(#av-skin)" />
      <path d="M93 172c4 2 4 11 1 15" stroke="#A9764E" strokeWidth="2" fill="none" opacity="0.5" />
      <path d="M207 172c-4 2-4 11-1 15" stroke="#A9764E" strokeWidth="2" fill="none" opacity="0.5" />

      {/* Face */}
      <path
        d="M95 160c0-44 15-64 55-64s55 20 55 64c0 38-10 72-30 92-10 9-40 9-50 0-20-20-30-54-30-92z"
        fill="url(#av-skin)"
      />

      {/* Cheek and jaw shading */}
      <path
        d="M95 168c2 34 11 62 28 78 11 9 43 9 54 0 17-16 26-44 28-78-5 38-15 64-31 76-10 7-38 7-48 0-16-12-26-38-31-76z"
        fill="#A9764E"
        opacity="0.26"
      />

      {/* Stubble along the jaw, and heavier on the chin */}
      <path
        d="M101 188c1 30 10 56 26 71 12 10 34 10 46 0 16-15 25-41 26-71-4 34-14 56-28 66-12 8-30 8-42 0-14-10-24-32-28-66z"
        fill="#241E19"
        opacity="0.26"
      />
      <path
        d="M128 236c6 4 13 6 22 6s16-2 22-6c-2 14-9 23-22 23s-20-9-22-23z"
        fill="#241E19"
        opacity="0.3"
      />

      {/* Eyebrows: heavy, straight, close-set */}
      <path d="M108 156c11-9 27-11 39-6l-1 8c-11-4-25-3-35 5l-3-7z" fill="url(#av-hair)" />
      <path d="M192 156c-11-9-27-11-39-6l1 8c11-4 25-3 35 5l3-7z" fill="url(#av-hair)" />

      {/* Eyes */}
      <path d="M112 167c5-9 21-9 26 0-5 8-21 8-26 0z" fill="#F6F2E2" />
      <path d="M162 167c5-9 21-9 26 0-5 8-21 8-26 0z" fill="#F6F2E2" />
      <circle cx="125" cy="167" r="5.4" fill="#4A3A2C" />
      <circle cx="175" cy="167" r="5.4" fill="#4A3A2C" />
      <circle cx="125" cy="167" r="2.4" fill="#15100C" />
      <circle cx="175" cy="167" r="2.4" fill="#15100C" />
      <circle cx="127" cy="165" r="1.3" fill="#FFFFE3" opacity="0.9" />
      <circle cx="177" cy="165" r="1.3" fill="#FFFFE3" opacity="0.9" />
      <path
        d="M112 167c5-9 21-9 26 0"
        stroke="#2A211A"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M162 167c5-9 21-9 26 0"
        stroke="#2A211A"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M116 177c6 3 14 3 20 0"
        stroke="#A9764E"
        strokeWidth="1.6"
        fill="none"
        opacity="0.45"
        strokeLinecap="round"
      />
      <path
        d="M164 177c6 3 14 3 20 0"
        stroke="#A9764E"
        strokeWidth="1.6"
        fill="none"
        opacity="0.45"
        strokeLinecap="round"
      />

      {/* Nose */}
      <path
        d="M150 172c-3 14-8 26-10 32 2 4 18 4 20 0-2-6-7-18-10-32z"
        fill="#C89268"
        opacity="0.5"
      />
      <path d="M140 204c3 4 17 4 20 0" stroke="#9E6B44" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path
        d="M138 201c-3 2-4 5-2 6"
        stroke="#9E6B44"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M162 201c3 2 4 5 2 6"
        stroke="#9E6B44"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Moustache */}
      <path
        d="M150 214c-8-5-20-6-27 0-5 4-4 10 2 10 6-1 14-4 25-4s19 3 25 4c6 0 7-6 2-10-7-6-19-5-27 0z"
        fill="url(#av-hair)"
      />

      {/* Mouth */}
      <path d="M133 229c8-3 26-3 34 0-6 7-28 7-34 0z" fill="#A85F52" />
      <path
        d="M133 229c8 6 26 6 34 0"
        stroke="#7E4238"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />

      {/* Hair: tall, wavy, swept up and slightly across */}
      <path
        d="M95 172c-8-42-6-80 20-98 22-16 58-20 86-6 29 15 17 50 14 104-3-16-5-32-10-43-7-13-18-20-33-22-19-3-42 2-57 11-12 7-17 30-20 54z"
        fill="url(#av-hair)"
      />
      <path
        d="M104 92c16-24 48-36 80-30 24 5 39 18 43 35-15-16-35-25-59-25-26 0-48 10-64 20z"
        fill="#4A4038"
        opacity="0.8"
      />
      <path
        d="M112 88c17-15 43-21 66-17"
        stroke="#5A4E43"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M120 74c17-11 38-15 57-12"
        stroke="#5A4E43"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Sideburns */}
      <path d="M97 152c-2 16-1 32 2 42 3-15 3-30 2-42h-4z" fill="url(#av-hair)" />
      <path d="M203 152c2 16 1 32-2 42-3-15-3-30-2-42h4z" fill="url(#av-hair)" />

      {/* Stray strand across the forehead */}
      <path
        d="M146 122c-10 4-18 10-22 18"
        stroke="#2A231D"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}
