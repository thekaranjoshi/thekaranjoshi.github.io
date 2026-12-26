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
  visual?: "pipeline";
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
      "Catalogue, cart, order history, order chat and five-step tracking from Ordered to Delivered",
      "Development, testing, hosting and support handled by me",
      "39 automated tests, including the database access rules, run on GitHub",
    ],
    tech: ["React", "Vite", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase", "Vercel", "Vitest"],
    image: { src: "/projects/orderly-hub.webp", alt: "Orderly Hub landing page" },
    live: "https://orderly-hub-rho.vercel.app/",
    code: "https://github.com/thekaranjoshi/orderly-hub",
    note: "Built AI-assisted (Lovable, Codex, Claude), reviewed and tested by me. Demo logins are shown on the page. Sample data resets every night.",
    featured: true,
  },
  {
    slug: "keenmail",
    title: "KeenMail",
    kind: "Professional",
    tag: "Email campaign platform · Optimoz",
    blurb:
      "Built the frontend from scratch, took over a basic CRUD backend and wrote the product-specific APIs.",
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
    slug: "joshiji",
    title: "Joshiji Namkeen",
    kind: "Personal",
    tag: "Shop website sample · Live",
    blurb:
      "A single-page website for a small food shop. It began as a concept I pitched to a local farsan shop and is shown here under a sample brand.",
    points: [
      "Menu in clear categories with a Sunday specials section",
      "One-tap WhatsApp, call and map links",
      "Responsive, hand-crafted and hosted on GitHub Pages",
    ],
    tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    image: { src: "/projects/joshiji.webp", alt: "Joshiji Namkeen sample website home section" },
    live: "https://thekaranjoshi.github.io/joshiji-namkeen/",
    code: "https://github.com/thekaranjoshi/joshiji-namkeen",
    note: "A sample brand, not a real shop or a paid client project.",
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
      "55 xUnit tests, run automatically on GitHub",
    ],
    tech: [".NET 8", "C#", "Blazor", "EF Core", "PostgreSQL", "xUnit"],
    image: { src: "/projects/library.webp", alt: "Library Management System dashboard" },
    live: "https://library-management-demo-yzsj.onrender.com/",
    code: "https://github.com/thekaranjoshi/LibraryManagementSystem",
    note: "Demo sign-in: librarian / library@123. Sample data resets every night.",
  },
  {
    slug: "edukart",
    title: "EduKart",
    kind: "Personal",
    tag: "Final-year project, graded A · originally built without AI",
    blurb:
      "An e-commerce app I designed and developed on my own in my final semester, January to April 2021.",
    points: [
      "Shop and admin panels, with cart, checkout and product search",
      "MongoDB database design and software requirements specification",
      "Updated in 2026 with AI help: security fixes and current React and Node",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    image: { src: "/projects/edukart.webp", alt: "EduKart store home page" },
    live: "https://thekaranjoshi.github.io/edukart/",
    code: "https://github.com/thekaranjoshi/edukart",
    note: "The demo runs in your browser with sample data.",
  },
  {
    slug: "edumato",
    title: "Edumato",
    kind: "Personal",
    tag: "Course project · 2020",
    blurb:
      "A restaurant finder and table booking app, built by following a course during my Edureka internship and submitted as my 7th-semester project.",
    points: [
      "Search by city and filter by cuisine and cost",
      "Restaurant details, table booking and booking list",
      "Updated in 2026 with AI help: security fixes and current React and Node",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    image: { src: "/projects/edumato.webp", alt: "Edumato home page" },
    live: "https://thekaranjoshi.github.io/edumato/",
    code: "https://github.com/thekaranjoshi/edumato",
    note: "The demo runs in your browser with sample data.",
  },
  {
    slug: "kj-computers",
    title: "KJ Computer Services",
    kind: "Personal",
    tag: "Shop website sample · Live",
    blurb:
      "A single-page website for a computer sales and repair shop, in English and Gujarati. It began as a concept for a local shop and is shown here under a sample brand.",
    points: [
      "Product filters and one-tap price enquiries on WhatsApp",
      "A short form that opens a ready-to-send WhatsApp message",
      "No framework, responsive and hosted on GitHub Pages",
    ],
    tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    image: { src: "/projects/kj-computers.webp", alt: "KJ Computer Services sample website home section" },
    live: "https://thekaranjoshi.github.io/kj-computer-services/",
    code: "https://github.com/thekaranjoshi/kj-computer-services",
    note: "A sample brand, not a real shop or a paid client project.",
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
    role: "Software Engineer",
    period: "Jun 2023 — Apr 2026",
    points: [
      "Built the frontend of KeenMail, an email campaign platform, from scratch, and wrote its product-specific backend APIs.",
      "Built interfaces and reusable components for SuperHIT IIS, a US immunisation information system using HL7/FHIR.",
      "Authored Cypress UI and Java backend test suites used for regression checks and CI/CD.",
      "Helped reduce OpenHIT's total build size by about 8.3%.",
    ],
    tech: ["React", "Next.js", "TypeScript", "Node.js", "Java", "Cypress"],
  },
  {
    company: "Tata Consultancy Services",
    role: "Assistant System Engineer · SAP ABAP",
    period: "Jul 2021 — Sep 2022",
    points: [
      "Resolved client-reported billing, program and production-support issues.",
      "Built and enhanced ABAP reports using ALV and BAPIs.",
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
