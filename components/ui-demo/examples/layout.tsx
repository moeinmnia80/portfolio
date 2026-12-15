"use client";

import { useState } from "react";

import "../css/layout.css";
import { Button } from "../../ui-lib/button";
import { Separator } from "../../ui-lib/separator";
import { ScrollArea } from "../../ui-lib/scroll-area";
import { AspectRatio } from "../../ui-lib/aspect-ratio";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui-lib/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../ui-lib/collapsible";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../../ui-lib/accordion";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../ui-lib/card";

export function CardDemo() {
  return (
    <div className="w-full max-w-sm">
      <Card>
        <CardHeader>
          <CardTitle as="h3">Team plan</CardTitle>
          <CardDescription>Up to 10 members, billed monthly.</CardDescription>
          <CardAction>
            <Button size="sm" variant="ghost">
              Edit
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p>Shared projects, priority support and a 99.9% uptime promise.</p>
        </CardContent>
        <CardFooter>
          <Button>Upgrade</Button>
          <Button variant="outline">Compare</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export function TabsDemo() {
  return (
    <Tabs defaultValue="account" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="billing" disabled>
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">Make changes to your account here.</TabsContent>
      <TabsContent value="password">Change your password here.</TabsContent>
    </Tabs>
  );
}

export function TabsLine() {
  return (
    <Tabs defaultValue="overview" activationMode="manual" className="w-full max-w-md">
      <TabsList variant="line">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Arrow keys move focus, Enter or Space selects (manual activation).</TabsContent>
      <TabsContent value="activity">Nothing happened yet.</TabsContent>
      <TabsContent value="settings">Settings live here.</TabsContent>
    </Tabs>
  );
}

export function TabsVertical() {
  return (
    <Tabs defaultValue="one" orientation="vertical" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="one">General</TabsTrigger>
        <TabsTrigger value="two">Security</TabsTrigger>
        <TabsTrigger value="three">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="one">General preferences.</TabsContent>
      <TabsContent value="two">Two-factor, sessions and keys.</TabsContent>
      <TabsContent value="three">Email and push settings.</TabsContent>
    </Tabs>
  );
}

export function AccordionSingle() {
  return (
    <Accordion type="single" collapsible defaultValue="a" className="w-full max-w-md">
      <AccordionItem value="a">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes. It follows the WAI-ARIA accordion pattern.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Does it animate?</AccordionTrigger>
        <AccordionContent>Height animates in CSS only, and respects reduced motion.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="c" disabled>
        <AccordionTrigger>Disabled item</AccordionTrigger>
        <AccordionContent>You cannot open this.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export function AccordionMultiple() {
  return (
    <Accordion type="multiple" defaultValue={["a", "b"]} className="w-full max-w-md">
      <AccordionItem value="a">
        <AccordionTrigger>Shipping</AccordionTrigger>
        <AccordionContent>Orders leave the warehouse within one business day.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Returns</AccordionTrigger>
        <AccordionContent>Free returns for 30 days.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export function CollapsibleDemo() {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-sm">
      <div className="flex items-center justify-between gap-3">
        <strong>3 repositories</strong>
        <CollapsibleTrigger asChild>
          <Button size="sm" variant="outline">
            {open ? "Hide" : "Show"}
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <ul className="mt-3 grid gap-2">
          <li>@moeinmnia/ui</li>
          <li>@moeinmnia/motion</li>
          <li>@moeinmnia/perfscope</li>
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}

export function ScrollAreaDemo() {
  return (
    <ScrollArea label="Release notes" fade style={{ height: 160, width: 280 }}>
      <div className="grid gap-3 p-3">
        {Array.from({ length: 14 }, (_, i) => (
          <div key={i}>Release 0.{i + 1}.0</div>
        ))}
      </div>
    </ScrollArea>
  );
}

export function AspectRatioDemo() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <AspectRatio ratio={16 / 9} style={{ background: "var(--ui-accent-soft)", borderRadius: "var(--ui-radius-md)" }}>
        <div className="grid size-full place-items-center">16 / 9</div>
      </AspectRatio>
      <AspectRatio ratio={1} style={{ background: "var(--ui-accent-soft)", width: 120, borderRadius: "var(--ui-radius-md)" }}>
        <div className="grid size-full place-items-center">1 / 1</div>
      </AspectRatio>
    </div>
  );
}

export function SeparatorDemo() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <div>
        <strong>Moein</strong>
        <p className="opacity-70">Frontend developer</p>
      </div>
      <Separator />
      <div className="flex h-5 items-center gap-3">
        <span>Blog</span>
        <Separator orientation="vertical" />
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Source</span>
      </div>
    </div>
  );
}
