import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";

import { PageTransitions } from "@/components/PageTransitions";
import { site } from "@/data/site";

import "./globals.css";
import { PerfscopeDev } from "../components/perfscope-dev";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description:
    "Fullstack developer (React, TypeScript, Node.js, SQL/NoSQL) building fast, accessible, creative interfaces, plus tiny open-source packages.",
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name}: ${site.role}`,
    description:
      "Creative fullstack developer and author of @moeinmnia/motion.",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#060606",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <PageTransitions />
        <PerfscopeDev />
        {children}
      </body>
    </html>
  );
}
