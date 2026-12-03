---
name: Preview after export builds
description: Avoiding missing development assets after production static-export verification.
---

Restart the running Next.js preview after a production export build finishes, not in parallel with the build.

**Why:** A successful export into an alternate output folder still left the concurrently running development preview serving 404s for its stylesheet and main JavaScript chunks. Restarting after the build restored those assets without code changes.

**How to apply:** Do not assume a separate export directory fully isolates the running development server. For future build checks, finish the build first, then restart the preview and verify its stylesheet and JavaScript assets respond successfully.
