"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useScrolled } from "@moeinmnia/motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { site } from "@/data/site";
import { packages, type Pkg } from "@/data/packages";

const statusTone: Record<Pkg["status"], string> = {
  Released: "text-accent-2 border-accent-2/40",
  "In development": "text-accent border-accent/40",
  Planned: "text-dim border-line",
};

function PackageCard({
  p,
  onNavigate,
  downloads,
}: {
  p: Pkg;
  onNavigate: () => void;
  downloads?: string;
}) {
  return (
    <li
      data-palette={p.palette}
      className="group relative flex min-h-40 flex-col gap-3 bg-ink p-5 transition hover:bg-panel"
    >
      <div className="flex items-start justify-between gap-3">
        <Link
          href={`/${p.slug}`}
          onClick={onNavigate}
          className="font-mono text-base leading-snug after:absolute after:inset-0 group-hover:text-accent"
        >
          {p.name}
        </Link>
        {/* <span
          className={`label shrink-0 whitespace-nowrap border px-2 py-1 text-[10px] ${statusTone[p.status]}`}
        >
          {p.status}
        </span> */}
      </div>
      <p className="text-sm leading-relaxed text-dim">{p.summary}</p>
      <span
        aria-hidden="true"
        className="label mt-auto text-[11px] text-accent transition group-hover:translate-x-1"
      >
        Open →
      </span>
      {downloads && (
        <span className="label absolute bottom-5 right-5 text-[11px] text-dim">
          {downloads} downloads
        </span>
      )}
    </li>
  );
}

/** one entry of the mega menu: a package and its formatted total downloads (when npm answered) */
export type NavTop = { slug: string; downloads?: string };

/**
 * `top` is the three most downloaded packages, ranked on the server (components/Shell.tsx). The desktop mega
 * menu shows exactly those; "Browse all packages" and the mobile menu list every package.
 */
export function Nav({ top }: { top: NavTop[] }) {
  const megaPackages = top.flatMap(({ slug, downloads }) => {
    const p = packages.find((x) => x.slug === slug);
    return p ? [{ p, downloads }] : [];
  });
  const pathname = usePathname();
  const home = pathname === "/";
  const bar = useScrolled<HTMLElement>();

  const [open, setOpen] = useState(false); // mobile menu
  const [mega, setMega] = useState(false); // packages mega menu

  const menuId = useId();
  const megaId = useId();

  const megaBtn = useRef<HTMLButtonElement>(null);
  const megaWrap = useRef<HTMLDivElement>(null);
  const megaPanel = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef(0);
  /** true while the menu was opened by hovering: the first click then keeps it open instead of closing it */
  const openedByHover = useRef(false);

  const closeAll = useCallback(() => {
    setOpen(false);
    setMega(false);
  }, []);

  useEffect(closeAll, [pathname, closeAll]);

  useEffect(() => {
    if (!open && !mega) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mega) megaBtn.current?.focus();
      closeAll();
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (
        mega &&
        !megaWrap.current?.contains(t) &&
        !megaPanel.current?.contains(t)
      )
        setMega(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open, mega, closeAll]);

  const hoverIn = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    if (!mega) openedByHover.current = true;
    setMega(true);
  };
  const hoverOut = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hoverTimer.current = window.setTimeout(() => {
      openedByHover.current = false;
      setMega(false);
    }, 180);
  };
  const focusOut = (e: React.FocusEvent) => {
    const next = e.relatedTarget as Node | null;
    if (!megaWrap.current?.contains(next) && !megaPanel.current?.contains(next))
      setMega(false);
  };

  const inPackages =
    pathname === "/packages" ||
    packages.some(
      (p) => pathname === `/${p.slug}` || pathname.startsWith(`/${p.slug}/`),
    );
  const contactHref = "#contact";
  const current = packages.find(
    (p) => pathname === `/${p.slug}` || pathname.startsWith(`/${p.slug}/`),
  );

  return (
    <header
      ref={bar}
      data-scrolled="false"
      data-open={open || mega}
      className="nav fixed inset-x-0 top-0 z-50"
    >
      <div className="wrap relative flex h-16 items-center justify-between md:h-18">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold tracking-tight"
          aria-label={`${site.name}, home`}
        >
          <span
            className="grid size-6 place-items-center bg-accent text-[13px] text-on-accent"
            aria-hidden="true"
          >
            M
          </span>
          Moein
        </Link>

        <nav
          aria-label="Main"
          className="label hidden items-center gap-7 lg:flex"
        >
          <div
            ref={megaWrap}
            className="relative"
            onPointerEnter={hoverIn}
            onPointerLeave={hoverOut}
            onBlur={focusOut}
          >
            <button
              ref={megaBtn}
              type="button"
              aria-expanded={mega}
              aria-controls={megaId}
              onClick={() => {
                if (mega && openedByHover.current) {
                  openedByHover.current = false; // pin it open
                  return;
                }
                setMega((v) => !v);
              }}
              className={`flex items-center gap-2 uppercase transition hover:text-paper ${inPackages ? "text-accent" : "text-paper/80"}`}
            >
              Packages
              <svg
                aria-hidden="true"
                viewBox="0 0 12 12"
                className={`size-3 transition-transform duration-300 ease-[cubic-bezier(.2,.7,.2,1)] ${mega ? "-rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.5 4.5 6 8l3.5-3.5" />
              </svg>
            </button>
          </div>

          {current && (
            <Link
              href={`/${current.slug}/docs`}
              className={`flex items-center gap-2 px-3 py-3 transition ${
                pathname.startsWith(`/${current.slug}/docs`)
                  ? "text-accent"
                  : "text-paper hover:text-accent"
              }`}
            >
              Docs
              <svg
                aria-hidden="true"
                viewBox="0 0 12 12"
                className="size-3"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 9 9 3M4.5 3H9v4.5" />
              </svg>
            </Link>
          )}
          {home && (
            <>
              <a
                href={contactHref}
                className="border border-line px-4 py-3 text-paper transition hover:bg-accent hover:text-on-accent"
              >
                Contact
              </a>
              <a
                href={site.github}
                rel="noopener"
                className="text-paper/80 transition hover:text-paper"
              >
                GitHub
              </a>
            </>
          )}
        </nav>

        <button
          type="button"
          className="label -mr-2 flex h-11 items-center gap-2 px-2 lg:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden="true" className="grid w-4 gap-1">
            <i
              className={`block h-px bg-current transition ${open ? "translate-y-1.25 rotate-45" : ""}`}
            />
            <i
              className={`block h-px bg-current transition ${open ? "opacity-0" : ""}`}
            />
            <i
              className={`block h-px bg-current transition ${open ? "-translate-y-1.25 -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      {/* mega menu: its own block under the bar, so it inherits none of the nav's 11px uppercase label type */}
      <div
        ref={megaPanel}
        id={megaId}
        inert={!mega}
        data-open={mega}
        onPointerEnter={hoverIn}
        onPointerLeave={hoverOut}
        onBlur={focusOut}
        className="mega absolute inset-x-0 top-full hidden border-y border-line bg-ink font-sans text-base normal-case tracking-normal lg:block"
      >
        <div className="wrap grid items-start gap-10 py-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <div>
            <p className="label text-accent">Packages</p>
            <p className="mt-3 text-sm leading-relaxed text-dim">
              Small, focused tools I build and publish. These are the most
              downloaded; each one has its own page with docs and live
              examples.
            </p>
            <Link
              href="/packages"
              onClick={closeAll}
              className="label mt-5 inline-block text-paper underline-offset-4 hover:text-accent hover:underline"
            >
              Browse all packages →
            </Link>
          </div>
          <ul className="grid auto-rows-fr gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
            {megaPackages.map(({ p, downloads }) => (
              <PackageCard
                key={p.slug}
                p={p}
                downloads={downloads}
                onNavigate={closeAll}
              />
            ))}
          </ul>
        </div>
      </div>

      <div
        id={menuId}
        hidden={!open}
        className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-line lg:hidden"
      >
        <nav aria-label="Mobile" className="wrap grid gap-6 py-5">
          <div className="grid text-2xl font-semibold tracking-tight">
            <Link
              href="/packages"
              onClick={closeAll}
              className="flex min-h-12 items-center justify-between border-b border-line"
            >
              All packages{" "}
              <span aria-hidden="true" className="text-accent">
                →
              </span>
            </Link>
            {current && (
              <Link
                href={`/${current.slug}/docs`}
                onClick={closeAll}
                className="flex min-h-12 items-center justify-between border-b border-line"
              >
                {current.name} docs{" "}
                <span aria-hidden="true" className="text-accent">
                  →
                </span>
              </Link>
            )}
            {home && (
              <a
                href={contactHref}
                onClick={closeAll}
                className="flex min-h-12 items-center justify-between border-b border-line"
              >
                Contact{" "}
                <span aria-hidden="true" className="text-accent">
                  →
                </span>
              </a>
            )}
          </div>
          <ul className="grid gap-px border border-line bg-line">
            {packages.map((p) => (
              <PackageCard key={p.slug} p={p} onNavigate={closeAll} />
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
