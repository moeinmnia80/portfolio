import type { Pkg } from "@/data/packages";
import { HeroLink } from "@/components/PageHero";
import { CopyButton } from "@/components/CopyButton";

/** The same three actions on every package: install chip (once published), docs, the package's own repo. */
export function PackageHeroActions({ pkg }: { pkg: Pkg }) {
  return (
    <>
      {pkg.install && (
        <div className="flex items-center border border-line bg-ink/60 font-mono text-sm backdrop-blur">
          <code className="px-4 py-3">{pkg.install}</code>
          <CopyButton text={pkg.install} />
        </div>
      )}
      <HeroLink href={`/${pkg.slug}/docs`} solid>
        Read the docs →
      </HeroLink>
      {pkg.gallery && <HeroLink href={pkg.gallery.href}>Browse icons →</HeroLink>}
      <HeroLink href={pkg.repo} external>
        GitHub
      </HeroLink>
    </>
  );
}
