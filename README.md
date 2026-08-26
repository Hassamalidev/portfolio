# Hassam Ali, Portfolio

An editorial, single-page portfolio built for winning freelance work.
React + Vite + Tailwind v4, with an "Ink Wash" palette.

## Run it

```bash
npm install     # already done
npm run dev     # http://localhost:5173
npm run build   # production files land in dist/
npm run preview # serve the built output locally
```

## Palette

| Token | Hex | Used for |
| --- | --- | --- |
| Ink | `#4A4A4A` | body text, dark surfaces |
| Mist | `#CBCBCB` | rules, quiet detail |
| Paper | `#FFFFE3` | page background |
| Slate | `#6D8196` | accents, links, metrics |

Light and dark are both defined in [src/index.css](src/index.css) as CSS variables
(`--bg`, `--fg`, `--line`, `--accent`). Change them there and the whole site follows.
For small text on the paper background the site uses a deepened slate (`#4E6076`) so
it stays readable. Worth keeping if you retune the colours.

## Edit your content

Almost everything lives in one file: [src/data/content.js](src/data/content.js).

**Do these before you share the link:**

1. `profile.links`: done. Upwork, GitHub, LinkedIn and email are all set to your real
   accounts. Only `resume` is still a placeholder, and it goes live the moment you put
   a `resume.pdf` in [public/](public/).
2. **Turn off Vercel Deployment Protection on the RAG System project.** Both RAG URLs
   currently redirect to a Vercel SSO login, so a client clicking that link sees a
   sign-in wall, not your work. Vercel → the project → Settings → Deployment Protection.
3. `projects`: nine real, live builds. The write-ups were drafted from the deployed
   apps themselves, so they should be accurate, but read them and fix anything wrong.
   Keep the shape: problem → approach → outcome, with two metrics. That structure is
   what convinces a client.
4. `stats`: "< 12h average reply time" is your claim to keep or change. The other three
   are counted from the projects.
5. Drop a `resume.pdf` into [public/](public/) if you want the résumé link live.

### Adding a project

Append to the `projects` array and set `kind` to one of the values in `projectFilters`
(the filter chips and their counts update themselves). Every project needs a working
`link`, because the section promises the client that everything is live.

### Demo credentials

Do not put the Frontline Prep admin login in this repo. It is a public site and a public
build; anything in `content.js` ships to every visitor. If you want clients to see
inside, make a separate read-only demo account and use the commented `demo` field on
that project. Since those admin credentials have been shared in plain text, rotate the
password.

## Structure

```
src/
  App.jsx              section order
  hooks.js             scroll reveal, theme, active nav section, progress bar
  index.css            palette, typography, grain, animations
  data/content.js      ← all copy and links
  components/
    Primitives.jsx     Container, Section, SectionHead, Reveal
    Nav.jsx            sticky header, mobile sheet, dark-mode toggle
    Hero.jsx           name, headline, stats
    Marquee.jsx        scrolling tech strip
    Projects.jsx       expandable case studies
    Services.jsx       six hireable packages
    Skills.jsx         grouped stack
    About.jsx          story + four-step process
    Faq.jsx            objection handling
    Contact.jsx        closing call to action
    Footer.jsx
```

## Deploy

The build output is static, so anything works. Easiest:

- **Vercel**: `npx vercel` from this folder, accept the defaults.
- **Netlify**: drag the `dist/` folder onto the Netlify dashboard.
- **GitHub Pages**: push, then serve `dist/` (set `base` in `vite.config.js` to your
  repo name first if it is not served from the domain root).

## Notes

- Dark mode follows the OS on first visit, then remembers the choice.
- Everything respects `prefers-reduced-motion`.
- No external requests except Google Fonts.

## Your photo

The hero reads `public/portrait.jpg`. Save your headshot there and it appears
immediately, with no code change. Until that file exists you get an "HA" monogram in
its place, so nothing looks broken.

What works best: head and shoulders, roughly 3:4 portrait crop, about 800px wide,
face in the upper two-thirds (the frame is an arch, so the top is rounded). The site
washes it toward the slate accent and restores full colour on hover.

Use a real photograph rather than an illustrated avatar. On Upwork a real face is
worth more than a stylised one.

## One section per screen

On a laptop-width viewport at least 620px tall, each section is sized to exactly one
screen (`.screen` in [src/index.css](src/index.css)) and the page snaps between them.
Below that (phones, tablets, short windows) the rules switch off entirely and every
section flows at its natural height, which is the only way long copy stays readable on
a small screen.

The rule uses `min-height`, never `height`. If content ever outgrows the viewport it
grows the section rather than being clipped, so nothing is ever lost.

Three things keep it honest:

- Headings scale on both axes (`.display-hero`, `.display-section`) so a 720px screen
  is not spent on one line of type.
- The hero portrait is bound by viewport height, not width (`.portrait-frame`).
- The project detail panel scrolls inside itself (`.screen-scroll`) rather than pushing
  its section past one screen.

If you add content and a section starts to overflow, trim there first, or drop
`screen` from that one `<Section>` and let it flow.
