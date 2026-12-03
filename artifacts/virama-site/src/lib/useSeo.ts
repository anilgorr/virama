// In Next.js App Router, metadata (title, description, canonical, schema)
// is handled by generateMetadata() in each route file.
// This hook is kept as a compatibility shim and is intentionally a no-op.
export function useSeo(_props: {
  title: string;
  description: string;
  canonicalPath?: string;
  schema?: Record<string, unknown>;
}) {}
