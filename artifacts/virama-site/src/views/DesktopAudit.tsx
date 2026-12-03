const AUDIT_ITEMS = [
  {
    category: "LCP — Largest Contentful Paint",
    target: "< 2.5s desktop",
    items: [
      {
        check: "Hero image preload",
        status: "pass",
        detail:
          '<link rel="preload" fetchpriority="high"> in layout.tsx for both desktop (/images/hero-farm-stay-near-bangalore.webp) and mobile (/images/hero-mobile.webp) using media queries.',
      },
      {
        check: "Hero img fetchpriority=\"high\"",
        status: "pass",
        detail:
          "The hero <img> in Home.tsx has fetchPriority=\"high\" and loading=\"eager\" set directly on the element.",
      },
      {
        check: "Hero image format",
        status: "pass",
        detail:
          "Hero images served as .webp (not JPEG/PNG). Delivered via <picture> + <source> for media-query-based responsive switching.",
      },
      {
        check: "Blog hero images",
        status: "pass",
        detail:
          "All 6 blog hero images carry loading=\"eager\" and fetchPriority=\"high\" (or decoding=\"async\"). Body images carry loading=\"lazy\" decoding=\"async\".",
      },
      {
        check: "Image optimization (avif/webp server)",
        status: "na",
        detail:
          "Not applicable — site uses output: \"export\" (static). Next.js image optimization requires a server. Images are pre-converted to .webp manually.",
      },
    ],
  },
  {
    category: "CLS — Cumulative Layout Shift",
    target: "< 0.1",
    items: [
      {
        check: "Explicit width/height on all <img> tags",
        status: "pass",
        detail:
          "All <img> tags across Home, Events, Gallery, and all 6 blog posts carry width and height attributes. Browser uses these to reserve intrinsic aspect ratio before image loads.",
      },
      {
        check: "aspect-ratio on image containers",
        status: "pass",
        detail:
          "Accommodation grid (Home), Events card grid, and Gallery grid all have explicit aspect-ratio or fixed height on their containers. Gallery uses aspect-square (1:1). Cards use h-52 + aspect-ratio:3/2.",
      },
      {
        check: "Font loading CLS",
        status: "pass",
        detail:
          "Fonts are self-hosted woff2 files inlined in <head> via @font-face with font-display:swap. No Google Fonts network request. No FOUT causing layout shift.",
      },
    ],
  },
  {
    category: "FID / INP — Interaction to Next Paint",
    target: "< 200ms",
    items: [
      {
        check: "No render-blocking scripts",
        status: "pass",
        detail:
          "No third-party scripts (analytics, chat widgets, etc.) are injected. Next.js chunks are code-split per route. JS payload: 102 kB shared + route-level chunks.",
      },
      {
        check: "Lazy loading below-fold images",
        status: "pass",
        detail:
          "All non-hero images in Home (accommodation grid, about section), Events cards, Gallery grid, and all blog body images use loading=\"lazy\" decoding=\"async\". Reduces main-thread decode cost on load.",
      },
      {
        check: "Interactive components deferred",
        status: "pass",
        detail:
          "FAQ accordions are client components (\"use client\") but only hydrate after initial paint. Navbar and Hero are static HTML at first render.",
      },
    ],
  },
  {
    category: "Fonts",
    target: "No network requests on load",
    items: [
      {
        check: "No @import from Google Fonts",
        status: "pass",
        detail:
          "Zero Google Fonts imports anywhere in the codebase. Inter and Playfair Display are self-hosted as .woff2 files in /public/fonts/.",
      },
      {
        check: "font-display: swap on all @font-face",
        status: "pass",
        detail:
          "All 12 @font-face declarations in layout.tsx include font-display:swap. Text is visible immediately in fallback font, then swapped when webfont loads.",
      },
      {
        check: "Font preconnect",
        status: "na",
        detail:
          "Not needed — fonts are self-hosted, no external domain to preconnect to.",
      },
    ],
  },
  {
    category: "Cache Headers (Netlify)",
    target: "Repeat visit TTFB < 50ms",
    items: [
      {
        check: "JS/CSS chunks — immutable, 1 year",
        status: "pass",
        detail:
          "netlify.toml: /_next/static/* → Cache-Control: public, max-age=31536000, immutable. These assets have content-hash filenames so safe to cache forever.",
      },
      {
        check: "Fonts — immutable, 1 year",
        status: "pass",
        detail:
          "netlify.toml: /fonts/* → Cache-Control: public, max-age=31536000, immutable.",
      },
      {
        check: "Images — 30 days",
        status: "pass",
        detail:
          "netlify.toml: /images/* → Cache-Control: public, max-age=2592000. Root-level .png/.webp/.jpg → 7 days.",
      },
      {
        check: "HTML pages — 1 day",
        status: "pass",
        detail:
          "netlify.toml: /*.html → Cache-Control: public, max-age=86400, must-revalidate.",
      },
    ],
  },
  {
    category: "next.config.ts",
    target: "Static export constraints",
    items: [
      {
        check: "compress: true",
        status: "pass",
        detail:
          "Default in Next.js. For static export, Netlify handles gzip/brotli compression automatically — no config needed.",
      },
      {
        check: "images.formats: ['avif', 'webp']",
        status: "na",
        detail:
          "Not applicable with output: \"export\". Image optimization server is disabled. Images are pre-converted to .webp instead.",
      },
      {
        check: "headers() in next.config.ts",
        status: "na",
        detail:
          "Not applicable with output: \"export\". Cache and security headers are set in netlify.toml instead.",
      },
    ],
  },
];

const STATUS_CONFIG = {
  pass: {
    label: "PASS",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-700",
    dot: "bg-emerald-500",
  },
  na: {
    label: "N/A",
    bg: "bg-gray-50",
    border: "border-gray-200",
    text: "text-gray-500",
    dot: "bg-gray-400",
  },
  fail: {
    label: "FAIL",
    bg: "bg-red-50",
    border: "border-red-200",
    text: "text-red-700",
    dot: "bg-red-500",
  },
};

const PASS_COUNT = AUDIT_ITEMS.flatMap((c) => c.items).filter((i) => i.status === "pass").length;
const NA_COUNT = AUDIT_ITEMS.flatMap((c) => c.items).filter((i) => i.status === "na").length;
const TOTAL = AUDIT_ITEMS.flatMap((c) => c.items).length;

export default function DesktopAudit() {
  return (
    <main className="w-full min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4">

        {/* Header */}
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
            Internal — Not indexed by search engines
          </p>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Core Web Vitals Audit
          </h1>
          <p className="text-gray-500 mb-6">
            virama.in — Desktop + Mobile optimisation checklist. Run against Lighthouse or
            PageSpeed Insights to verify targets.
          </p>

          {/* Score bar */}
          <div className="flex items-center gap-6 p-5 bg-white rounded-2xl border border-gray-200 shadow-sm">
            <div className="text-center">
              <p className="text-3xl font-bold text-emerald-600">{PASS_COUNT}</p>
              <p className="text-xs text-gray-500 mt-0.5">Passing</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-400">{NA_COUNT}</p>
              <p className="text-xs text-gray-500 mt-0.5">N/A (static export)</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-red-500">0</p>
              <p className="text-xs text-gray-500 mt-0.5">Failing</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-xs text-gray-400">{TOTAL} checks total</p>
              <p className="text-xs text-gray-400 mt-0.5">Last updated: April 2026</p>
            </div>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-8">
          {AUDIT_ITEMS.map((section) => (
            <div key={section.category} className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h2 className="font-bold text-gray-900">{section.category}</h2>
                <span className="text-xs text-gray-400 font-mono">target: {section.target}</span>
              </div>
              <div className="divide-y divide-gray-100">
                {section.items.map((item) => {
                  const cfg = STATUS_CONFIG[item.status as keyof typeof STATUS_CONFIG];
                  return (
                    <div key={item.check} className="px-6 py-4 flex items-start gap-4">
                      <div className={`shrink-0 mt-0.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-bold border ${cfg.bg} ${cfg.border} ${cfg.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                        {cfg.label}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-800 text-sm mb-0.5">{item.check}</p>
                        <p className="text-xs text-gray-500 leading-relaxed">{item.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* How to verify */}
        <div className="mt-10 bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="font-bold text-gray-900 mb-4">How to Verify with Lighthouse</h2>
          <ol className="space-y-2 text-sm text-gray-600">
            <li className="flex gap-2"><span className="font-bold text-gray-400 shrink-0">1.</span>Open Chrome DevTools → Lighthouse tab</li>
            <li className="flex gap-2"><span className="font-bold text-gray-400 shrink-0">2.</span>Select &ldquo;Desktop&rdquo; device and &ldquo;Performance&rdquo; category</li>
            <li className="flex gap-2"><span className="font-bold text-gray-400 shrink-0">3.</span>Run on <strong>virama.in</strong> (not localhost — need real CDN cache headers)</li>
            <li className="flex gap-2"><span className="font-bold text-gray-400 shrink-0">4.</span>Targets: LCP &lt; 2.5s · CLS &lt; 0.1 · INP &lt; 200ms · FCP &lt; 1.8s</li>
            <li className="flex gap-2"><span className="font-bold text-gray-400 shrink-0">5.</span>Also run on <strong>PageSpeed Insights</strong> (pagespeed.web.dev) for real-world CrUX data</li>
          </ol>
        </div>

      </div>
    </main>
  );
}
