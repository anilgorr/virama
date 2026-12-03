# virama.in

Built files of the virama.in site, from Anil's export of 3 Nov 2026 with updated prices
(couple ₹11,000 incl. food, Saturday ₹42,000, food ₹1,200/person).

As of 3 Dec 2026 this is NEWER than what is live: the Netlify production deploy
(`6ae20f4e6ba6b1d398a3e349`, 28 Oct 2026, project `classy-mermaid-c4209d`) still shows the
old prices. The first commit in this repo is that live deploy, for reference.

This is the **built output** of a Next.js static export (`output: 'export'`), not the
original Next.js source. Each route is a plain `.html` file (with a matching `.txt`
RSC payload), and `_next/static` holds the compiled JS/CSS chunks.

- `netlify.toml`: redirects (www → apex, legacy WordPress URLs), headers, functions dir
- `netlify/functions/availability.js`: the one serverless function (booking availability)
- `images/`, `videos/`, `fonts/`: static assets
- `.htaccess`: Apache config for GoDaddy hosting (ignored by Netlify)
- `sitemap.xml`, `robots.txt`, `llms.txt`, `.well-known/`: SEO / AI-crawler files

Deploy: the site was published by drag-and-drop (no Git link). Uploading this folder to
Netlify, or linking this repo with publish directory `.` and no build command, reproduces it.
