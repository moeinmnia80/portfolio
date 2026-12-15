import type { Metadata } from "next";

import { Shell } from "@/components/Shell";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Skills } from "@/components/home/Skills";
import { Contact } from "@/components/home/Contact";
import { Packages } from "@/components/home/Packages";
import { Projects } from "@/components/home/Projects";
import { Services } from "@/components/home/Services";
import { PageMarquee } from "@/components/PageMarquee";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const roles = [
  "Fullstack Developer",
  "React",
  "TypeScript",
  "Next.js",
  "Node.js",
  "SQL / NoSQL",
  "Prompt Eng",
  "Context",
  "Agent",
  "Harness",
];

export default function Home() {
  return (
    <Shell palette="zar">
      <Hero />
      <PageMarquee items={roles} label="What I do" />
      <About />
      <Services />
      <Skills />
      <Projects />
      <Packages />
      <Contact />
    </Shell>
  );
}
