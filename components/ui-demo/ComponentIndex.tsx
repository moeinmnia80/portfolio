"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import "./css/feedback.css";
import { Badge } from "@/components/ui-lib/badge";
import { Input } from "@/components/ui-lib/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui-lib/toggle-group";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui-lib/card";
import { EmptyState, EmptyStateDescription, EmptyStateTitle } from "@/components/ui-lib/empty-state";

export type IndexItem = { slug: string; title: string; lead: string; group: string };

/** Every component page, filterable by name and by group. Built from the library's own Input, ToggleGroup, Card, Badge and EmptyState. */
export function ComponentIndex({ items, groups }: { items: IndexItem[]; groups: string[] }) {
  const [group, setGroup] = useState("all");
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) => (group === "all" || i.group === group) && (!q || `${i.title} ${i.lead}`.toLowerCase().includes(q)));
  }, [items, group, query]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <Input type="search" aria-label="Filter components" placeholder={`Filter ${items.length} components`} value={query} onChange={(e) => setQuery(e.target.value)} className="w-full sm:w-72" />
        <ToggleGroup type="single" variant="outline" aria-label="Group" value={group} onValueChange={(v) => setGroup(v || "all")} className="flex-wrap">
          <ToggleGroupItem value="all">All</ToggleGroupItem>
          {groups.map((g) => (
            <ToggleGroupItem key={g} value={g}>
              {g}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <p aria-live="polite" className="label mt-4 text-dim">
        {shown.length} of {items.length}
      </p>

      {shown.length ? (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((d) => (
            <li key={d.slug}>
              <Card className="relative h-full transition-colors hover:bg-panel">
                <CardHeader>
                  <Badge variant="outline" className="w-fit">
                    {d.group}
                  </Badge>
                  <CardTitle as="h3" className="text-lg">
                    <Link href={`/ui/docs/${d.slug}`} className="after:absolute after:inset-0">
                      {d.title}
                    </Link>
                  </CardTitle>
                  <CardDescription>{d.lead}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState className="mt-4 border border-line">
          <EmptyStateTitle>No component matches</EmptyStateTitle>
          <EmptyStateDescription>Try another name, or pick “All”.</EmptyStateDescription>
        </EmptyState>
      )}
    </div>
  );
}
