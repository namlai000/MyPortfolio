# Chou Tùng Đạt — Portfolio

A responsive static portfolio built from the CV. The public site is in `public/`; the source CV stays outside that directory and is not included in deployments.

## Design

The visual direction is inspired by getdesign's Cursor system: warm light surfaces, restrained orange accents, fine borders, and subtle motion. Shared CSS variables are in `public/design-tokens.css`.

## Cloudflare Workers

This portfolio is deployed as a **Worker with static assets**, not as a Pages project. Wrangler publishes the contents of `public/` under the Worker named `portfolio`.

Set the Cloudflare build deploy command to:

```sh
npx wrangler deploy
```

The build environment needs `CLOUDFLARE_API_TOKEN` set as a secret with permission to edit Workers in the account that owns the deployment. Do not commit the token.

The Wrangler config enables observability. This site serves static assets without running Worker code, so invocation logs may not include ordinary asset requests.