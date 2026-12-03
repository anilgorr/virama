# virama.in

Source for the Virama Farm Stay website (https://virama.in), exported from the
`Virama` Repl on Replit on 3 Dec 2026.

## Layout

pnpm workspace (Node 24 on Replit, Node 20 on Netlify).

- `artifacts/virama-site/`: **the website**. Next.js 15 App Router, Tailwind 4, static
  export (`output: "export"`). Pages live in `app/`, shared UI in `src/`, static assets in
  `public/` (images, fonts, video).
- `netlify.toml` (root): Netlify build settings plus all redirects and headers.
- `scripts/deploy-netlify.mjs`: old Replit-era manual deploy (API zip upload). Not needed
  once Netlify is linked to this repo.

## Deploy

Netlify project `classy-mermaid-c4209d` builds from this repo: every push to `main`
goes live on virama.in. Branches and pull requests get preview URLs.
- `lib/`, `artifacts/api-server` scaffolding: Replit template packages, not used by the site.
- `virama/`: an older plain-HTML version of the site, kept from the Repl.

## Build

```sh
pnpm install
pnpm --filter @workspace/virama-site run build   # -> artifacts/virama-site/out
```

`build` runs `next build` and then inlines critical CSS into the 32 HTML pages.

## Environment

None needed. Airbnb was removed from the site in Dec 2026, along with the
`availability` Netlify function that read its calendar.

## History

The first two commits hold built output only (the 28 Oct live Netlify deploy and the
3 Nov export with new prices). From the third commit on, the repo holds source.
Large Replit-only folders were left out: `attached_assets/` (165 MB of screenshots,
not imported by the code), `generated-artifacts/` (old deploy zips), `.next-*` build
caches and the Repl's 9 GB `.git`.
