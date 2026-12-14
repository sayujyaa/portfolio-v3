export interface Project {
  ID: string;
  TITLE: string;
  KIND: "Client" | "Personal";
  YEAR: string;
  SUMMARY: string;
  HIGHLIGHTS: readonly string[];
  STACK: readonly string[];
  LINK?: string;
  GITHUB?: string;
}

/** Rendered in this order on the canvas: client work first. */
export const PROJECTS: readonly Project[] = [
  {
    ID: "project-ganesh-hemp",
    TITLE: "Ganesh Hemp",
    KIND: "Client",
    YEAR: "2026",
    SUMMARY:
      "An e-commerce platform built for Ganesh Adi so Ganesh Hemp can sell its products online. A team project I contributed to.",
    HIGHLIGHTS: [
      "Team build: I was one of several contributors",
      "Online storefront and product catalogue",
      "TanStack Start frontend on a Supabase backend",
    ],
    STACK: ["TanStack Start", "Supabase", "TypeScript"],
    LINK: "https://www.ganeshhemps.com/",
  },
  {
    ID: "project-indigo",
    TITLE: "Indigo Gallery Kathmandu",
    KIND: "Client",
    YEAR: "2025",
    SUMMARY:
      "An online home for a Kathmandu art gallery, where they can show their paintings, talk with buyers and sell artwork.",
    HIGHLIGHTS: [
      "Showcase for the gallery's paintings",
      "Buyers and the gallery can message each other",
      "Built end to end, then handed over to the gallery",
    ],
    STACK: ["MongoDB", "Express", "React", "Node.js", "TypeScript"],
    LINK: "https://indigo-rouge.vercel.app/",
  },
  {
    ID: "project-penguina",
    TITLE: "Penguina's Mart",
    KIND: "Personal",
    YEAR: "2025",
    SUMMARY: "A modern e-commerce storefront with a Postgres backend.",
    HIGHLIGHTS: [],
    STACK: ["Next.js", "PostgreSQL"],
    LINK: "https://penguinamart.vercel.app/",
    GITHUB: "https://github.com/AyjuYaas/penguinamart",
  },
  {
    ID: "project-therafind",
    TITLE: "Therafind",
    KIND: "Personal",
    YEAR: "2024",
    SUMMARY:
      "A social platform for mental-health support and awareness.",
    HIGHLIGHTS: [],
    STACK: ["MERN", "TypeScript"],
    LINK: "https://therafind.vercel.app/",
    GITHUB: "https://github.com/AyjuYaas/therafind",
  },
  {
    ID: "project-niraamayae",
    TITLE: "Niraamayae Assistant",
    KIND: "Personal",
    YEAR: "2024",
    SUMMARY: "A personal assistant app for health and fitness.",
    HIGHLIGHTS: [],
    STACK: ["MERN"],
    LINK: "https://niraamayaegym.vercel.app/",
    GITHUB: "https://github.com/AyjuYaas/niraamayaegym",
  },
];

/** Stable display code for a project, e.g. "P01". */
export const projectCode = (id: string) =>
  `P${String(PROJECTS.findIndex((p) => p.ID === id) + 1).padStart(2, "0")}`;

export interface BuildLogEntry {
  ID: string;
  PERIOD: string;
  TITLE: string;
  CONTEXT: string;
  ROLES?: readonly { TITLE: string; PERIOD: string }[];
  SUMMARY: string;
  POINTS: readonly string[];
  STACK?: readonly string[];
  /** Project node ids this chapter links to on the canvas. */
  PROJECT_REFS?: readonly string[];
}

/** Newest first: the latest chapter sits at the top of the card. */
export const BUILD_LOG: readonly BuildLogEntry[] = [
  {
    ID: "zen-g-labs",
    PERIOD: "Jun 2026 — Present",
    TITLE: "Zen G Labs",
    CONTEXT: "Nepal",
    ROLES: [{ TITLE: "Senior Frontend Developer", PERIOD: "Jun 2026 — Present" }],
    SUMMARY:
      "I own the frontend architecture across our products. The job is everything a user never sees but always feels: how fast a page arrives, whether it works with a keyboard, whether search engines can find it, and whether a border sits exactly where it should.",
    POINTS: [
      "Own the frontend architecture: rendering strategy (SSR and SSG with Next.js and TanStack Start), routing, state management and component boundaries",
      "Deliver interactive, node-based products with React Flow and Zustand that present complex information in a way that sets each product apart",
      "Cut bundle size and latency with code splitting, tree shaking, lazy loading and dependency audits, measured against Core Web Vitals",
      "Raise accessibility towards WCAG 2.1 AA: semantic HTML, ARIA where needed, focus management and full keyboard navigation",
      "Make pages SEO friendly with server rendering, meta and Open Graph tags, structured data and sitemaps",
      "Set frontend standards for the team through code review, from spacing and border placement to complete user flows",
    ],
    STACK: ["React", "TypeScript", "Next.js", "React Flow", "Zustand", "Core Web Vitals"],
  },
  {
    ID: "resimator",
    PERIOD: "Dec 2024 — May 2026",
    TITLE: "Resimator OY",
    CONTEXT: "Nepal",
    ROLES: [{ TITLE: "Frontend Developer", PERIOD: "Dec 2024 — May 2026" }],
    SUMMARY:
      "Where I learned how a frontend holds together at scale: connecting it to many services, keeping its state predictable and shaping its architecture.",
    POINTS: [
      "Integrated third-party APIs and internal REST services into React and TypeScript apps, with typed API clients and consistent loading, error and retry handling",
      "Managed application state with Zustand and React Context, keeping global, feature and server state apart",
      "Designed the frontend system that handles the platform's domain-specific language (DSL), turning DSL definitions into working interface components",
      "Shaped the frontend architecture with feature-based modules and shared hooks, and tracked down production bugs with DevTools and network profiling",
    ],
    STACK: ["React", "TypeScript", "Zustand", "REST APIs", "DSL"],
  },
  {
    ID: "beeaver-tech",
    PERIOD: "Sep 2023 — Nov 2024",
    TITLE: "Beeaver Tech",
    CONTEXT: "Nepal",
    ROLES: [
      { TITLE: "Junior Frontend Developer", PERIOD: "Dec 2023 — Nov 2024" },
      { TITLE: "Frontend Intern", PERIOD: "Sep — Nov 2023" },
    ],
    SUMMARY:
      "Where it started. I spent most of my days writing code, and learned to build components once and use them everywhere.",
    POINTS: [
      "Built reusable React components such as forms, modals, tables and navigation, shared across the company's web apps",
      "Turned designs into responsive, mobile-first interfaces with JavaScript, React and Tailwind CSS",
      "Learned performance work in practice: React.memo, useMemo, useCallback, React.lazy with Suspense and image optimisation",
      "Promoted from intern to junior frontend developer after three months",
    ],
    STACK: ["JavaScript", "React", "Tailwind CSS"],
  },
];
