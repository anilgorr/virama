---
name: Route-specific head schema
description: Keeping homepage-only structured data in the head without making static pages dynamic.
---

With this project's Next.js 15 and React 19 setup, a small client component using `usePathname` inside the root `<head>` is prerendered with the correct pathname on each static route.

**Why:** Homepage-only video schema was required specifically in `<head>`. Reading request headers would make static export unsuitable, and moving schema after build would complicate client navigation.

**How to apply:** For route-specific head JSON-LD, keep the path guard and inspect the exported HTML to confirm the script appears in the intended page's head and is absent on other pages. Do not assume a client component means client-only schema.
