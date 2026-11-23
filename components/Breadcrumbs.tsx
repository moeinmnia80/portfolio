"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Home / Packages / @moeinmnia/motion / Docs / Text. Labels come from the server (Shell) as a path
 * -> label map, so this client component carries no docs data. Also emits BreadcrumbList JSON-LD.
 */
export function Breadcrumbs({ labels, baseUrl }: { labels: Record<string, string>; baseUrl: string }) {
  const pathname = usePathname();
  if (pathname === "/") return null;

  const segs = pathname.split("/").filter(Boolean);
  const trail: { label: string; href: string }[] = [{ label: "Home", href: "/" }];
  // package routes live at /<slug>, so insert the "Packages" level that has no URL segment of its own
  if (segs[0] !== "packages" && labels[`/${segs[0]}`] && labels["/packages"]) {
    trail.push({ label: labels["/packages"], href: "/packages" });
  }
  segs.forEach((_, i) => {
    const href = "/" + segs.slice(0, i + 1).join("/");
    trail.push({ label: labels[href] ?? segs[i]!.replace(/-/g, " "), href });
  });

  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${baseUrl}${c.href === "/" ? "" : c.href}`,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className="wrap pt-24 md:pt-28">
      <ol className="label flex flex-wrap items-center gap-x-2 gap-y-1 text-dim">
        {trail.map((c, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={c.href} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-paper">
                  {c.label}
                </span>
              ) : (
                <Link href={c.href} className="underline-offset-4 transition hover:text-paper hover:underline">
                  {c.label}
                </Link>
              )}
              {!last && (
                <span aria-hidden="true" className="text-accent">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </nav>
  );
}
