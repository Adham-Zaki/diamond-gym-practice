import type { NextConfig } from "next";

/**
 * Provider-neutral, static-export configuration (ADR-0002, ADR-0004).
 * - `output: "export"` produces a plain `out/` directory any static host can serve.
 * - `trailingSlash: true` emits `out/ar/index.html`, which every static host resolves for `/ar/`.
 * - No redirects/rewrites/headers/middleware: host requirements are specified in
 *   docs/technical-architecture.md §10 and applied at deploy time.
 * - No `next/image`: images are pre-generated and rendered natively (ADR-0006).
 */
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
