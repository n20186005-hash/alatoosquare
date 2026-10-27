# Ala-Too Square travel guide

Independent, unofficial, nonprofit educational visitor information in Kyrgyz, Russian and English. Static Astro site with a small Cloudflare Worker for canonical entrances and real error responses; no weather widget or analytics preference control.

Use the exact Node and pnpm versions in package.json. Run `pnpm install --frozen-lockfile`, `pnpm check`, `pnpm build`, then `pnpm exec wrangler deploy --dry-run`. The Worker project is `alatoosquare`.

Historical photo sources, dates and licences are served at `/IMAGE_CREDITS.txt`. Visitor sources and their check date appear on the site. Third-party listings do not guarantee event, museum or fountain access.
