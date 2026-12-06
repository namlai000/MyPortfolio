# Chou Tùng Đạt — Portfolio

A responsive static portfolio built from the CV. The public site is in `public/`; the source CV stays outside that directory and is not included in deployments.

## Cloudflare Pages

The Wrangler configuration targets the Cloudflare Pages project named `portfolio` and publishes `public/`. When using Git integration, leave the build command blank and use `public` as the build output directory. Pushes to the configured production branch will deploy automatically.

`wrangler.jsonc` is the source of truth for Pages configuration once used in a deployment. Confirm the project name matches the existing Pages project before deploying.

Pages Wrangler configuration does not support the `observability` key, so configure observability in the Cloudflare dashboard instead. This portfolio currently serves static files only; invocation logs require Pages Functions.

To publish manually with Wrangler from the repository root:

```sh
npx wrangler pages deploy
```

`npx wrangler deploy` deploys a Cloudflare Worker; use `wrangler pages deploy` for this Pages project. No build or install step is needed.

2026