import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // silences "multiple lockfiles" root warning: Turbopack should treat this folder as the root
  turbopack: { root: process.cwd() },
  images: { formats: ["image/avif", "image/webp"] },
  // Cheap, safe-by-default hardening that cannot break a page. A Content-Security-Policy is deliberately not set
  // here: Next.js inlines small scripts, so a useful CSP needs per-request nonces (proxy.ts) and is its own task.
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
      ],
    },
  ],
  // examples now live inside the docs of each package
  redirects: async () => [{ source: "/:pkg/examples", destination: "/:pkg/docs/examples", permanent: true }],
};

export default config;
