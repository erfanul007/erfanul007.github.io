# erfanul.com

The portfolio of Md Erfanul Islam Bhuiyan, Software Engineer in Berlin: [erfanul.com](https://erfanul.com/)

A static site built with Astro. Its texts are in [`src/content.ts`](src/content.ts), and the 3D scene is in [`src/scene/`](src/scene).

## Run it

Needs Node.js 22.23.4 or later.

```bash
npm ci
npm run dev
```

`npm run build` type-checks and writes the site to `dist/`. `npm run lint` checks the code.

`npm test` checks the built site in three browsers, which `npx playwright install` downloads once. `npm run test:links` checks that every outside link opens.

## Deploy

A push to `main` builds the site and publishes it to [Cloudflare Pages](.github/workflows/cloudflare.yml). A push to a `feature/` branch gets a preview link.

GitHub Pages stays switched on in the repo settings with `erfanul.com` as its domain, because it redirects the old `erfanul007.github.io` links.

## Work on it

[`CLAUDE.md`](CLAUDE.md) holds the rules for people and coding agents. [`docs/spec/`](docs/spec) holds the design and why it was chosen. [`ui-ux/`](ui-ux/README.md) holds how a look gets chosen.
