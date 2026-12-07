# Chou Tùng Đạt — Portfolio

A responsive static portfolio built from the CV. The public site is in `public/`; the source CV stays outside that directory and is not included in deployments.

## Design

Modern dark "obsidian" direction: deep near-black surfaces, aurora glow accents, glass-style cards, and the signature orange brand accent (`#ff6b2c`) used for gradients and highlights.

- **Typography**: Space Grotesk (display), Inter (body), JetBrains Mono (labels) via Google Fonts.
- **Design tokens**: shared CSS variables live in `public/design-tokens.css`.
- **Interactions**: `public/main.js` handles the typewriter hero greeting, scroll-reveal animations (IntersectionObserver), the sticky header state, and the mobile menu. All motion respects `prefers-reduced-motion`.
- **Sections**: hero with typewriter "Hello, I'm…" greeting and animated deployment terminal, impact stats, bento-style project grid, categorized skills badges, expertise cards, about + certifications, and contact panel.

## Cloudflare Workers

This portfolio is deployed as a **Worker with static assets**, not as a Pages project. Wrangler publishes the contents of `public/` under the Worker named `portfolio`.

Set the Cloudflare build deploy command to:

```sh
npx wrangler deploy
```

The build environment needs `CLOUDFLARE_API_TOKEN` set as a secret with permission to edit Workers in the account that owns the deployment. Do not commit the token.

The Wrangler config enables observability. This site serves static assets without running Worker code, so invocation logs may not include ordinary asset requests.