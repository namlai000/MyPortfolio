# Portfolio — Chou Tùng Đạt

Personal portfolio site for a Cloud, DevOps & Applied AI engineer, built as a
React + TypeScript app on Cloudflare Workers.

## Stack

- **React 19 + TypeScript + Vite** scaffolded with `npm create cloudflare@latest` (default React template, Workers platform)
- **Cloudflare Workers + Static Assets** via `@cloudflare/vite-plugin` — the Worker in `worker/index.ts` handles `/api/*`; the built site in `dist/client` is served as assets
- **Design system**: dark "obsidian" theme with orange accent — tokens in `src/styles/design-tokens.css`, all component styling in `src/styles/styles.css` (ported from the original static site)
- Fonts: Space Grotesk / Inter / JetBrains Mono via Google Fonts

## Structure

```
index.html               # HTML shell (meta, OG tags, fonts)
src/
  main.tsx               # React entry, imports styles
  App.tsx                # section composition + scroll-reveal observer
  components/
    Header.tsx           # sticky header, scroll state, mobile menu
    Hero.tsx             # typewriter "Hello, I'm…" greeting + deployment terminal
    Stats.tsx            # impact stats band
    Work.tsx             # project cards (data-driven)
    Skills.tsx           # categorized skill badges with staggered reveal
    Expertise.tsx        # expertise cards + applied-AI spotlight + toolbelt
    About.tsx            # bio, education, certifications, languages
    Contact.tsx          # email / GitHub / Facebook cards + availability pill
    Footer.tsx
  styles/                # design tokens + full stylesheet
worker/index.ts          # Cloudflare Worker entry (API stub)
wrangler.jsonc           # Workers config (name: "portfolio")
```

## Commands

```sh
npm run dev       # local dev server (Vite + Cloudflare runtime)
npm run build     # type-check + production build
npm run preview   # build + serve the production bundle locally
npm run deploy    # build + deploy to Cloudflare Workers
```

All motion respects `prefers-reduced-motion`.

## History

This site started as a static HTML/CSS/JS site in `public/`. It was ported to
React component-by-component (interactions from the old `public/main.js` now
live in React hooks). The original static version is preserved in git history
(commit before the React migration).