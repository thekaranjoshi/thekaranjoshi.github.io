// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Karan Joshi",
  role: "Full-Stack Software Engineer",
  location: "Gandhinagar, Gujarat, India",
  email: "karanakdm@gmail.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://thekaranjoshi.github.io",
  resume: "/Karan_Joshi_Resume.pdf",
  summary:
    "Full-stack software engineer with 4+ years across healthcare, ERP and business software. React and Next.js up front, Node.js and SQL behind.",
  links: {
    github: "https://github.com/thekaranjoshi",
    linkedin: "https://www.linkedin.com/in/karanjoshi5620/",
    certificate:
      "https://www.edureka.co/certificates/mycertificate/a5901f01f328de16bf443d0afd9f873f",
  },
};

export const nav = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export const stats = [
  { value: "4+", label: "years building production software" },
  { value: "~100", label: "Cypress UI test cases authored" },
  { value: "150–200", label: "Java backend test cases (estimated)" },
  { value: "~502 KB", label: "JS/CSS cut from a healthcare site, as part of a team" },
];

export const stack = [
  "React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Express", "PostgreSQL",
  "MongoDB", ".NET Blazor", "Java", "Tailwind CSS", "Supabase", "Cypress",
  "Playwright", "Docker", "AWS",
];

export type Project = {
  slug: string;
  title: string;
  kind: "Client" | "Professional" | "Personal";
  tag: string;
  blurb: string;
  points: string[];
  tech: string[];
  image?: { src: string; alt: string };
  visual?: "pipeline" | "schema" | "panels";
  live?: string;
  code?: string;
  note?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "orderly-hub",
    title: "Orderly Hub",
    kind: "Client",
    tag: "Commissioned business app · Live",
    blurb:
      "Replaced phone calls, WhatsApp messages and paper registers with one ordering system for a real business and its regular customers.",
    points: [
      "Customer, employee and admin portals with role-based access",
      "Catalogue, cart, order history, order chat and Ordered → Packed → Dispatched tracking",
      "Requirements, stack, testing, hosting and support handled by me",
    ],
    tech: ["React", "Vite", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase", "Vercel"],
    image: { src: "/projects/orderly-hub.webp", alt: "Orderly Hub landing page" },
    live: "https://orderly-hub-rho.vercel.app/",
    note: "Built AI-assisted (Lovable + Codex), reviewed and tested by me. Demo logins are shown on the page. Source is private.",
    featured: true,
  },
  {
    slug: "keenmail",
    title: "KeenMail",
    kind: "Professional",
    tag: "Email campaign platform · Optimoz",
    blurb:
      "Took over the backend two weeks in and delivered frontend and backend functionality within about a month.",
    points: [
      "Templates, contact groups, email providers and campaign modules",
      "One-time and recurring campaigns: daily, weekly or monthly",
      "Configurable background retry service with send-status logs",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "Amazon SES", "Docker"],
    visual: "pipeline",
    note: "Proprietary company project, so no code or screenshots.",
    featured: true,
  },
  {
    slug: "mehtaji",
    title: "Mehtaji Namkeen",
    kind: "Personal",
    tag: "Website concept · Live",
    blurb:
      "Spotted a popular farsan shop with little online presence, then designed, built and pitched this single-page site to them.",
    points: [
      "Product showcase, shop story and map location",
      "One-tap WhatsApp ordering",
      "Responsive, hand-crafted and hosted on GitHub Pages",
    ],
    tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    image: { src: "/projects/mehtaji.webp", alt: "Mehtaji Namkeen website hero section" },
    live: "https://thekaranjoshi.github.io/mehtaji-namkeen/",
    code: "https://github.com/thekaranjoshi/mehtaji-namkeen",
    note: "A self-initiated concept, not a paid client project.",
  },
  {
    slug: "library",
    title: "Library Management System",
    kind: "Personal",
    tag: ".NET 8 Blazor Server",
    blurb:
      "A librarian's workspace for books, members, memberships, loans, reservations and fines.",
    points: [
      "Code-first data model with Entity Framework Core and PostgreSQL",
      "Automatic late-fine calculation and soft delete",
      "48 xUnit tests",
    ],
    tech: [".NET 8", "C#", "Blazor", "EF Core", "PostgreSQL", "xUnit"],
    visual: "schema",
    code: "https://github.com/thekaranjoshi/LibraryManagementSystem",
  },
  {
    slug: "educart",
    title: "Educart",
    kind: "Personal",
    tag: "Final-year project · built without AI",
    blurb:
      "A marketplace-style e-commerce app, designed and developed on my own in my final semester, January to April 2021.",
    points: [
      "Separate customer, seller and admin panels",
      "MongoDB database design",
      "Software requirements specification and documentation",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    visual: "panels",
  },
];

export const experience = [
  {
    company: "Sypram Technology",
    role: "Software Engineer",
    period: "Jul 2026 — Present",
    points: [
      "Turned static number cards in a college ERP into a configurable, role-based statistical dashboard with graphs and filters.",
      "Improved HR and leave workflows: onboarding documents, employee records, promotions and multi-level approvals.",
      "Independently built direct billing for walk-in purchases in a supply and ordering system.",
    ],
    tech: [".NET Blazor", "Node.js", "EJS", "PostgreSQL"],
  },
  {
    company: "Optimoz Engineering",
    role: "Full-Stack Web Developer",
    period: "Jun 2023 — Apr 2026",
    points: [
      "Owned frontend and backend delivery of KeenMail, an email campaign platform.",
      "Built interfaces and reusable components for SuperHIT IIS, a US immunisation information system using HL7/FHIR.",
      "Authored Cypress UI and Java backend test suites used for regression checks and CI/CD.",
      "Helped reduce OpenHIT's total build size by about 8.3%.",
    ],
    tech: ["React", "Next.js", "TypeScript", "Node.js", "Java", "Cypress"],
  },
  {
    company: "Tata Consultancy Services",
    role: "System Engineer · SAP ABAP",
    period: "Jul 2021 — Sep 2022",
    points: [
      "Resolved client-reported billing, program and production-support issues.",
      "Built and enhanced ABAP reports using ALV and BAPIs.",
      "Promoted from Assistant System Engineer after one year.",
    ],
    tech: ["SAP ABAP", "ALV", "BAPI"],
  },
];

export const skills = [
  {
    title: "Frontend",
    text: "Interfaces that stay fast and clear as features grow.",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS", "Bootstrap"],
    wide: true,
  },
  {
    title: "Backend",
    text: "APIs, auth and business workflows.",
    items: ["Node.js", "Express", "REST APIs", "Java", ".NET / Blazor", "EF Core"],
  },
  {
    title: "Data",
    text: "Relational and document modelling.",
    items: ["PostgreSQL", "MongoDB", "SQL", "MySQL", "Supabase"],
  },
  {
    title: "Testing",
    text: "Regression safety before every release.",
    items: ["Cypress", "Playwright", "Postman", "Manual & integration testing"],
  },
  {
    title: "Cloud & tooling",
    text: "Shipping and keeping it running.",
    items: ["Git & GitHub", "Docker", "AWS", "Vercel", "Linux", "Jira"],
  },
  {
    title: "AI-assisted development",
    text: "Faster delivery, with every change reviewed and tested.",
    items: ["Claude", "Codex", "Lovable", "OpenCode"],
    wide: true,
  },
  {
    title: "Domain",
    text: "Enterprise and healthcare context.",
    items: ["HL7 / FHIR", "SAP ABAP", "College ERP", "HR workflows"],
  },
];
