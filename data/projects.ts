export type Project = {
  id: string;
  index: string;
  name: string;
  kind: string;
  period: string;
  role: string;
  /** palette used only to color this project's preview */
  palette: string;
  summary: string;
  highlights: string[];
  stack: string[];
  live: string;
  repo: string;
};

/** Add a project here: the home "Selected work" explorer picks it up (add a mockup in components/home/ProjectArt.tsx). */
export const projects: Project[] = [
  {
    id: "cinmax",
    index: "01",
    name: "Cinmax",
    kind: "Movie & series platform",
    period: "Oct 2026 – present",
    role: "Full-Stack Developer",
    palette: "anari",
    summary:
      "A streaming-style catalog for movies, series and people, with a full admin panel behind it. Migrated from a Vite SPA to the Next.js App Router.",
    highlights: [
      "Admin for movies, series, people, categories and a weekly broadcast schedule",
      "Poster and backdrop uploads to S3-compatible storage through Server Actions",
      "Prisma schema on Neon Postgres, migrated without wiping data",
      "End-to-end tests with Playwright",
    ],
    stack: ["Next.js 16", "TypeScript", "Tailwind v4", "Prisma", "Neon Postgres", "React Query", "Playwright"],
    live: "https://cinmax-movies.vercel.app/",
    repo: "https://github.com/moeinmnia80/cinmax",
  },
  {
    id: "warehouse",
    index: "02",
    name: "Markist Warehouse",
    kind: "Warehouse management system",
    period: "2025 – 2026",
    role: "Frontend Developer, plus auth and PDF services",
    palette: "lajevard",
    summary:
      "Inventory, shipments and day-to-day operations for one or more warehouses: stock levels, shipment history, notifications and role-based access.",
    highlights: [
      "Feature-based architecture with RTK Query caching for images and PDFs, optimistic updates and rollback",
      "Role-based access for admins, warehouse staff and shipping partners",
      "Auth service with JWT and Google OAuth; invoice and shipment-summary PDFs",
      "Unit and integration tests",
    ],
    stack: ["React", "Redux Toolkit", "RTK Query", "Vite", "Node.js", "Express", "PostgreSQL", "Prisma"],
    live: "https://warehouse-markist.vercel.app/",
    repo: "https://github.com/moeinmnia80/warehouse",
  },
];
