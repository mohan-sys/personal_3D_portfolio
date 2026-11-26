# Mohan Raj Loganathan — portfolio

Personal site for a data engineer in Glasgow. Built to feel like apple.com: large type, generous whitespace,
restrained colour and smooth scroll-driven motion.

**Stack:** React 19 · Vite 7 · Tailwind CSS 4 · GSAP 3 + ScrollTrigger · Lenis · EmailJS

## Develop

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build
npm run lint
```

Contact form needs an `.env` with:

```
VITE_APP_EMAILJS_SERVICE_ID=
VITE_APP_EMAILJS_TEMPLATE_ID=
VITE_APP_EMAILJS_PUBLIC_KEY=
```

## Where things live

| Path | Purpose |
| --- | --- |
| `src/data/profile.js` | Every word on the site: bio, roles, projects, skills, education, certifications. Edit here first. |
| `src/index.css` | Design tokens and the typography / button / card system (`.t-headline`, `.btn-primary`, `.card` …). |
| `src/lib/scroll.js` | Lenis smooth scrolling synced with GSAP ScrollTrigger, anchor scrolling, scroll locking. |
| `src/components/Nav.jsx` | Fixed 48px glass nav that re-tints itself from each section's `data-theme`. |
| `src/components/ui/` | `Section`, `Container`, `SectionHeader`, `TextLink`, `Button`, `Chip`, `Reveal`, icons. |
| `src/sections/` | One file (plus optional `.css`) per section, in page order: Hero, Intro, Numbers, Experience, Projects, Skills, Education, Contact, Footer. |
| `public/images/opt/` | Optimised WebP assets (portrait, project covers, logos). |
| `public/images/logos/si/` | Monochrome brand marks for the Skills section (Simple Icons, white on transparent). |
| `assets-src/` | Source artwork that is not deployed: original portrait and project PNGs, company logos, and the HTML used to render the Kafka and ETL covers. |

## Updating content

- New role or project: add an entry in `src/data/profile.js`. Sections render from the arrays, so no JSX changes are needed.
- Project cover images are 1536×1024 compositions exported as WebP at 1400 and 800 wide. Re-export with `sharp` (`.webp({ quality: 84 })`) from `assets-src/`.
- Skills icons come from https://cdn.simpleicons.org/<slug>/ffffff; drop a new SVG in `public/images/logos/si/` and map it in `skillIcons`.
- Sections declare `theme="light" | "alt" | "dark"`; the nav and colour variables follow automatically.
