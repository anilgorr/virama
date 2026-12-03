// Post-build: inline critical CSS for each HTML page using critters,
// then make the full CSS file load asynchronously (non-blocking).
// This eliminates render-blocking CSS and improves FCP/LCP on mobile.
import Critters from 'critters';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs';
import { resolve, join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(__dirname, '..', process.env.NEXT_EXPORT_DIR || 'out');

function findHtml(dir, results = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) findHtml(full, results);
    else if (name.endsWith('.html')) results.push(full);
  }
  return results;
}

const critters = new Critters({
  path: outDir,
  publicPath: '/',
  preload: 'swap',
  inlineFonts: false,
  preloadFonts: false,
  pruneSource: false,
  logLevel: 'silent',
});

// Critters inlines critical CSS but leaves rel="stylesheet" due to Next.js's
// data-precedence attribute. Fix it: change to rel="preload" as="style" so
// the browser downloads CSS without blocking render.
function makeExternalCssAsync(html) {
  return html.replace(
    /<link\s+rel="stylesheet"\s+href="\/_next\/static\/css\/([^"]+)"\s*data-precedence="next"([^>]*)>/g,
    (match, cssFile, rest) => {
      const cleanRest = rest.replace(/\s*onload="[^"]*"/g, '');
      const href = `/_next/static/css/${cssFile}`;
      return (
        `<link rel="preload" as="style" href="${href}"` +
        ` onload="this.onload=null;this.rel='stylesheet'"${cleanRest}>` +
        `<noscript><link rel="stylesheet" href="${href}"></noscript>`
      );
    }
  );
}

const files = findHtml(outDir);
console.log(`Inlining critical CSS in ${files.length} HTML files...`);

let ok = 0, fail = 0;
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  try {
    let result = await critters.process(html);
    result = makeExternalCssAsync(result);
    writeFileSync(file, result);
    ok++;
  } catch (err) {
    console.warn(`Skipped ${file.replace(outDir, '')}: ${err.message}`);
    fail++;
  }
}
console.log(`Done: ${ok} processed, ${fail} skipped.`);
