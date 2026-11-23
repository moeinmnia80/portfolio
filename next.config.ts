import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // silences "multiple lockfiles" root warning: Turbopack should treat this folder as the root
  turbopack: { root: process.cwd() },
  images: { formats: ["image/avif", "image/webp"] },
  // examples now live inside the docs of each package
  redirects: async () => [{ source: "/:pkg/examples", destination: "/:pkg/docs/examples", permanent: true }],
};

export default config;
