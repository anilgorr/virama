#!/usr/bin/env node
/**
 * Build + deploy virama-site to Netlify.
 * Usage: node scripts/deploy-netlify.mjs
 * Requires env vars: NETLIFY_AUTH_TOKEN  NETLIFY_SITE_ID
 */

import { execSync }                             from "child_process";
import { readFileSync } from "fs";
import { fileURLToPath }                        from "url";
import path                                     from "path";

const ROOT     = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE_DIR = path.join(ROOT, "artifacts/virama-site");
const DEPLOY_DIST_DIR = ".next-deploy";
const OUT_DIR  = path.join(SITE_DIR, DEPLOY_DIST_DIR);
const ZIP_PATH = path.join(SITE_DIR, "virama-deploy.zip");

const TOKEN   = process.env.NETLIFY_AUTH_TOKEN;
const SITE_ID = process.env.NETLIFY_SITE_ID;

if (!TOKEN || !SITE_ID) {
  console.error("❌  Set NETLIFY_AUTH_TOKEN and NETLIFY_SITE_ID in Replit Secrets.");
  process.exit(1);
}

// 0 — Clear build output
// The dev server and production build use different webpack chunk IDs.
// Removing old exports also ensures that retired static routes are never deployed.
console.log("🧹  Clearing build output…");
execSync(`rm -rf "${path.join(SITE_DIR, DEPLOY_DIST_DIR)}" "${OUT_DIR}"`, { stdio: "inherit" });

// 1 — Build
console.log("🔨  Building…");
execSync("pnpm --filter @workspace/virama-site run build", {
  cwd: ROOT, stdio: "inherit",
  env: {
    ...process.env,
    NODE_ENV: "production",
    NEXT_DIST_DIR: DEPLOY_DIST_DIR,
    NEXT_EXPORT_DIR: DEPLOY_DIST_DIR,
  },
});

// 2 — Zip  (uses Python which is always available)
console.log("📦  Packaging…");
execSync(
  `python3 -c "
import zipfile, pathlib
z = zipfile.ZipFile('${ZIP_PATH}', 'w', zipfile.ZIP_DEFLATED)
for f in sorted(pathlib.Path('${OUT_DIR}').rglob('*')):
    if f.is_file(): z.write(f, f.relative_to('${OUT_DIR}'))
z.close()
print('ZIP ready:', round(pathlib.Path('${ZIP_PATH}').stat().st_size/1024/1024,1), 'MB')
"`,
  { cwd: ROOT, stdio: "inherit" }
);

// 3 — Deploy via Netlify API
console.log("🚀  Deploying to Netlify…");
const body = readFileSync(ZIP_PATH);

const res = await fetch(
  `https://api.netlify.com/api/v1/sites/${SITE_ID}/deploys`,
  {
    method:  "POST",
    headers: { "Content-Type": "application/zip", Authorization: `Bearer ${TOKEN}` },
    body,
  }
);

if (!res.ok) {
  console.error(`❌  Netlify ${res.status}: ${await res.text()}`);
  process.exit(1);
}

const d = await res.json();
console.log("✅  Live at:", d.deploy_ssl_url ?? d.ssl_url ?? d.url);
