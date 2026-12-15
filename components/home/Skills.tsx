"use client";

import { skillGroups } from "@/data/site";
import { SKILL_ORDER } from "@/constants/skills";
import { SkillPanel } from "./skills/SkillPanel";
import { pinnedHeightSvh } from "./skills/utils";
import { useSkillsSnap } from "./skills/useSkillsSnap";

const groups = SKILL_ORDER.flatMap((id) => skillGroups.find((g) => g.id === id) ?? []);

/**
 * Pinned skills section. Scrolling moves one group at a time: the current group fades out, the next
 * fades in, and the page settles exactly on it, so two groups are never on screen together. With
 * reduced motion (or a short screen) the groups simply stack.
 */
export function Skills() {
  const { root, active, pinned } = useSkillsSnap(groups.length);

  return (
    <section
      ref={root}
      id="skills"
      data-section="Skills"
      aria-labelledby="skills-title"
      data-pinned={pinned}
      style={{ height: pinned ? `${pinnedHeightSvh(groups.length)}svh` : undefined }}
      className="relative border-y border-line"
    >
      <div className={pinned ? "sticky top-0 flex h-svh flex-col overflow-hidden pt-24" : "py-20"}>
        <div className="wrap flex w-full flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label text-accent">Skills</p>
            <h2 id="skills-title" className="h2 mt-3 text-[clamp(2rem,4.5vw,3.75rem)]">
              The toolbox.
            </h2>
          </div>
          <p className="label flex items-center gap-x-6 text-dim">
            <span className="flex items-center gap-2">
              <i aria-hidden="true" className="block h-3.5 w-6 border border-paper/60" /> Used in projects
            </span>
            <span className="flex items-center gap-2">
              <i aria-hidden="true" className="block h-3.5 w-6 border border-dashed border-paper/50" /> Familiar
            </span>
          </p>
        </div>

        <div className={pinned ? "relative mt-2 grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)]" : "mt-8 grid gap-px bg-line"}>
          {groups.map((group, i) => (
            <SkillPanel key={group.id} group={group} index={i} isActive={i === active} pinned={pinned} />
          ))}
        </div>
      </div>
    </section>
  );
}
