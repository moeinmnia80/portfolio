/** Everything you may want to edit lives here (text, links, photo). */
export const site = {
  name: "Moein Mohammadnia",
  handle: "moeinmnia80",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  role: "Fullstack Developer",
  stackLine: "React & TypeScript  |  Node.js & SQL/NoSQL",
  aiLine: ["Prompt Eng", "Context", "Agent", "Harness"],
  github: "https://github.com/moeinmnia80",
  npm: "https://www.npmjs.com/package/@moeinmnia/motion",
  install: "npm i @moeinmnia/motion",
} as const;

export const about = [
  "Hi there! I am a Fullstack Developer passionate about transforming complex ideas into seamless, scalable, and high-performance user experiences. My core expertise lies in the React ecosystem and TypeScript, where I focus on writing clean, DRY, and maintainable code.",
  "During my two years of professional experience working within a Science and Technology Park, I learned how to thrive in fast-paced, innovation-driven environments and deliver high-quality products under real-world constraints.",
  "While my primary focus is on the frontend, my proficiency in Node.js, Express, and database management (MySQL & MongoDB) gives me a holistic view of web architecture. This allows me to bridge the gap between client-side and server-side seamlessly and collaborate effectively with backend teams.",
];

export const services = [
  {
    title: "Frontend engineering",
    text: "React, Next.js and TypeScript interfaces that are fast, accessible and easy to maintain: feature-based architecture, clean code, tested with Vitest.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
  },
  {
    title: "Fullstack web apps",
    text: "From the UI to the API and the database: Node.js and Express services, REST or GraphQL, JWT auth, SQL and NoSQL data models.",
    tags: ["Node.js", "Express", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Creative & motion UI",
    text: "Scroll storytelling, micro-interactions, custom cursors and WebGL scenes, built on my own tiny animation package.",
    tags: ["Motion", "Three.js", "Canvas", "GSAP-free"],
  },
  {
    title: "AI-assisted development",
    text: "Prompt engineering, context design and agent harnesses that make a team ship faster without losing code quality.",
    tags: ["Prompting", "Context", "Agents", "Harness"],
  },
  {
    title: "Performance & accessibility",
    text: "Code splitting, lazy loading and caching strategies, with Core Web Vitals and keyboard and screen-reader support in mind.",
    tags: ["Web Vitals", "Lazy loading", "a11y"],
  },
] as const;

export type Skill = {
  name: string;
  /** "familiar": worked with, not yet my daily driver */ familiar?: boolean;
};
export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  items: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "core",
    title: "Core",
    blurb: "The foundation every screen stands on.",
    items: [
      "HTML",
      "CSS",
      "JavaScript (ES6+)",
      "React",
      "TypeScript",
      "Next.js",
    ].map((name) => ({ name })),
  },
  {
    id: "state",
    title: "State & data",
    blurb: "Server state, client state and the wire between them.",
    items: [
      "TanStack Query",
      "Redux Toolkit Query",
      "Redux Toolkit",
      "Zustand",
      "Apollo",
      "GraphQL",
      "Axios",
    ].map((name) => ({ name })),
  },
  {
    id: "ui",
    title: "UI & styling",
    blurb: "Fast to build, easy to theme.",
    items: [
      "Tailwind CSS",
      "shadcn/ui",
      "MUI",
      "styled-components",
      "Emotion",
    ].map((name) => ({ name })),
  },
  {
    id: "forms",
    title: "Forms & routing",
    blurb: "Validated input and predictable navigation.",
    items: ["React Hook Form", "Zod", "React Router"].map((name) => ({ name })),
  },
  {
    id: "backend",
    title: "Backend",
    blurb: "Enough server to see the whole system.",
    items: [
      "Node.js",
      "Express",
      "REST APIs",
      "JWT",
      "MySQL",
      "MongoDB",
      "PostgreSQL",
    ].map((name) => ({ name })),
  },
  {
    id: "tooling",
    title: "Tooling & AI",
    blurb: "A modern workflow, with AI in the loop.",
    items: [
      "Git",
      "GitHub",
      "npm",
      "pnpm",
      "Prompt engineering",
      "Context design",
      "Agents",
      "Harness",
    ].map((name) => ({ name })),
  },
  {
    id: "architecture",
    title: "Architecture",
    blurb: "Code that stays easy to change.",
    items: [
      "Feature-based architecture",
      "Clean Architecture",
      "DRY",
      "SOLID",
    ].map((name) => ({ name })),
  },
  {
    id: "performance",
    title: "Performance",
    blurb: "Fast is a feature.",
    items: [
      { name: "Code splitting" },
      { name: "Lazy loading" },
      { name: "Core Web Vitals", familiar: true },
      { name: "Caching strategies", familiar: true },
    ],
  },
  {
    id: "testing",
    title: "Testing",
    blurb: "Confidence to refactor.",
    items: [
      "Unit tests",
      "Integration tests",
      "Vitest",
      "React Testing Library",
    ].map((name) => ({ name })),
  },
];

export const contacts = [
  {
    id: "email",
    label: "Email",
    value: "moeinmohammadnia@yahoo.com",
    href: "mailto:moeinmohammadnia@yahoo.com",
    copy: "moeinmohammadnia@yahoo.com",
  },
  {
    id: "telegram",
    label: "Telegram",
    value: "@moein_mnia",
    href: "https://t.me/moein_mnia",
  },
  {
    id: "instagram",
    label: "Instagram",
    value: "@moeinmnia.dev",
    href: "https://instagram.com/moeinmnia.dev",
  },
  {
    id: "phone",
    label: "Phone",
    value: "0933 775 8902",
    href: "tel:+989337758902",
    copy: "09337758902",
  },
  {
    id: "github",
    label: "GitHub",
    value: "moeinmnia80",
    href: "https://github.com/moeinmnia80",
  },
] as const;
