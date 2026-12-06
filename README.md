# Chou Tùng Đạt — Portfolio

A responsive static portfolio built from the CV. The public site is in `public/`; the source CV stays outside that directory and is not included in deployments.

## Cloudflare Pages

For automatic deployments, connect this GitHub repository to a **Cloudflare Pages** project and set:

- **Build command:** leave blank (there is no build step)
- **Build output directory:** `public`

Cloudflare Pages will publish the contents of `public/` on each push to the configured production branch. Preview branches can be enabled in the Pages project settings.

To publish manually with Wrangler, use the Pages command (replace the placeholder with your existing Pages project name):

```sh
npx wrangler pages deploy public --project-name YOUR_PAGES_PROJECT_NAME
```

`npx wrangler deploy` deploys a Cloudflare Worker; it is not the deployment command for this static Pages site. You do not need a build or install step.
