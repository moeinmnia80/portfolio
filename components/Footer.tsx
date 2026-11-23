import Link from "next/link";
import { HoverRoll } from "@moeinmnia/motion/react";

import { packages } from "@/data/packages";
import { contacts, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-footer text-on-footer">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-semibold tracking-tight">{site.name}</p>
          <p className="mt-2 max-w-xs text-sm opacity-70">{site.role}. React, TypeScript, Node.js, SQL/NoSQL.</p>
        </div>
        <nav aria-label="Packages">
          <h2 className="label opacity-60">Packages</h2>
          <ul className="mt-4 grid gap-2">
            {packages.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="font-mono text-sm underline-offset-4 hover:underline">
                  {p.name}
                </Link>
                <span className="label ml-2 opacity-50">{p.status}</span>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Contact">
          <h2 className="label opacity-60">Contact</h2>
          <ul className="mt-4 grid gap-2">
            {contacts.map((c) => (
              <li key={c.id}>
                <a href={c.href} rel="noopener" className="text-sm underline-offset-4 hover:underline">
                  <HoverRoll parent="a" step={10}>
                    {c.label}
                  </HoverRoll>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="label wrap border-t border-current/15 py-5 opacity-60">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
