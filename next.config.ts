import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Keep Next's build workers in-process so the production build also works in
  // restricted sandboxes where spawning child processes is not permitted.
  experimental: {
    workerThreads: true,
  },
  turbopack: {
    root: process.cwd(),
  },
  // `npm run typecheck` remains the source of truth. This escape hatch is useful
  // in restricted CI sandboxes where spawning the type-check worker is blocked.
  typescript: {
    ignoreBuildErrors: process.env.NEXT_SKIP_TYPECHECK === "1",
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
