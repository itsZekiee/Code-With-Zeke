import type { ExperienceHighlights } from "@/db/schema";

export type RoleFocus = "fullstack" | "ui" | "both";
export type TagCategory = "role" | "tech" | "ui";
export type DemoType = "component" | "shader" | "sandbox";

export interface PortfolioTag {
  id: string;
  name: string;
  category: TagCategory;
}

export interface PortfolioMetric {
  id: string;
  label: string;
  value: string;
  tone?: "blue" | "peach" | "mint" | "pink";
}

export interface ProjectCaseMeta {
  role: string;
  timeline: string;
  team: string;
  tools: string;
  attribution:
    | "Solo Build"
    | "Academic / Capstone Build"
    | "Non-Profit Campus Initiative"
    | "Community Mentorship Lead"
    | "Team / OJT Contribution";
  theme: "dark" | "yellow" | "paper";
  tradeoffs: Array<{
    title: string;
    decision: string;
    rationale: string;
  }>;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  roleFocus: RoleFocus;
  summary: string;
  challengeMd: string;
  solutionMd: string;
  architectureMd: string;
  coverImageUrl: string;
  liveUrl: string | null;
  repoUrl: string | null;
  featured: boolean;
  sortOrder: number;
  publishedAt: string;
  tags: PortfolioTag[];
  metrics: PortfolioMetric[];
  caseMeta: ProjectCaseMeta;
}

export interface PortfolioExperience {
  id: string;
  companyName: string;
  companyLogoUrl: string | null;
  roleTitle: string;
  discipline: RoleFocus;
  location: string;
  startDate: string;
  endDate: string | null;
  highlightsJson: ExperienceHighlights;
  sortOrder: number;
}

export interface PortfolioPlaygroundItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  demoType: DemoType;
  previewUrl: string | null;
  sourceUrl: string | null;
  isVisible: boolean;
  createdAt: string;
  stickerLabel: string;
  tone: "blue" | "peach" | "mint" | "pink" | "yellow";
}

export interface CredentialItem {
  title: string;
  issuer: string;
  category: "Certification" | "Academic Honor" | "CTF Competition";
  tone: "blue" | "peach" | "mint" | "pink" | "yellow";
}

export const SITE_PROFILE = {
  brandName: "Code With Zeke",
  domain: "codewithzeke.dev",
  name: "CODE WITH ZEKE",
  shortName: "Zeke",
  fullName: "Niel Ezequiel Dungao",
  roleTitle: "Junior Full-Stack Developer & UI Designer",
  headline: "I build thoughtful web apps with clean UI and reliable backends.",
  subheadline:
    "Junior Full-Stack Developer & UI Designer, BSIT graduate (PUP Santa Maria Bulacan, 2022–2026), and Founder of Zypher Studio Developer Group—combining UI/UX sensibility with security-conscious full-stack execution.",
  availability: "Open to Junior Full-Stack, Frontend & UI Design roles — 2026",
  email: "habee2004@gmail.com",
  phone: "(+63) 965 201 2720",
  responseExpectation: "Typically replies within 24–48 business hours.",
  location: "Santa Maria, Bulacan, Philippines",
  education:
    "BS Information Technology · Polytechnic University of the Philippines – Santa Maria Bulacan Campus (2022–2026) · Consistent President's Lister",
  socials: [
    { label: "GitHub", href: "https://github.com/itsZekiee" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/zekieee2004/" },
    { label: "Figma", href: "https://www.figma.com/@zekieee" },
    { label: "Instagram", href: "https://www.instagram.com/lowkeyzekieee/" },
  ],
} as const;

export const AFFILIATIONS = [
  { name: "VastResult, Inc.", tone: "blue" as const, tag: "OJT · Web & UI/UX" },
  { name: "Zypher Studio", tone: "yellow" as const, tag: "Founder" },
  { name: "PUP Santa Maria", tone: "peach" as const, tag: "BSIT 2022–2026" },
  { name: "HackForGov CTF", tone: "mint" as const, tag: "Cybersecurity" },
  { name: "Trend University CTF", tone: "pink" as const, tag: "Security" },
  { name: "Binary Badlands", tone: "blue" as const, tag: "CTF" },
];

export const CREDENTIALS_AND_HONORS: CredentialItem[] = [
  {
    title: "Google UX Design Certificate",
    issuer: "Google / Coursera",
    category: "Certification",
    tone: "pink",
  },
  {
    title: "Certified Web Penetration Tester (CWPT)",
    issuer: "Web Application Security",
    category: "Certification",
    tone: "mint",
  },
  {
    title: "Consistent President's Lister",
    issuer: "PUP Santa Maria Bulacan (BSIT, 2022–2026)",
    category: "Academic Honor",
    tone: "yellow",
  },
  {
    title: "HackForGov · Trend University · Binary Badlands",
    issuer: "Competitive Capture The Flag (CTF) Honors",
    category: "CTF Competition",
    tone: "blue",
  },
];

export const CAPABILITY_GROUPS = {
  ui: {
    title: "UI & Design Systems",
    accent: "pink" as const,
    summary:
      "Grounded in Google UX Design principles—crafting accessible, tactile interfaces, clear user journeys, and reusable styling systems.",
    skills: [
      { label: "Figma", tone: "pink" as const },
      { label: "Tailwind CSS", tone: "blue" as const },
      { label: "Alpine.js", tone: "mint" as const },
      { label: "UI/UX Journeys", tone: "yellow" as const },
      { label: "WCAG AA Accessibility", tone: "peach" as const },
      { label: "Motion & Micro-interactions", tone: "pink" as const },
      { label: "Design Tokens", tone: "yellow" as const },
    ],
  },
  fullstack: {
    title: "Full-Stack Engineering",
    accent: "blue" as const,
    summary:
      "Practical full-stack foundations across relational databases, REST APIs, modern frontend frameworks, and OWASP-aware backend hardening.",
    skills: [
      { label: "JavaScript & TypeScript", tone: "yellow" as const },
      { label: "React & Next.js", tone: "blue" as const },
      { label: "PHP & Laravel", tone: "pink" as const },
      { label: "Angular", tone: "peach" as const },
      { label: "Java & Spring Boot", tone: "mint" as const },
      { label: "C & C#", tone: "blue" as const },
      { label: "MySQL · PostgreSQL · SQLite", tone: "mint" as const },
      { label: "Firebase", tone: "peach" as const },
      { label: "REST APIs", tone: "yellow" as const },
      { label: "Git / GitHub & Linux", tone: "pink" as const },
    ],
  },
};

export const PROJECT_CASE_META: Record<string, ProjectCaseMeta> = {
  "secure-vote-ph": {
    role: "Full-Stack Developer & Security-Focused Builder",
    timeline: "Dec 2025 – Feb 2026",
    team: "Academic / Project Team",
    tools: "PHP, Laravel, Tailwind CSS, Alpine.js, MySQL",
    attribution: "Academic / Capstone Build",
    theme: "dark",
    tradeoffs: [
      {
        title: "Server-Rendered Blade + Alpine.js vs. Heavy SPA",
        decision:
          "Used Laravel Blade views enhanced with lightweight Alpine.js interactions instead of a separate SPA bundle.",
        rationale:
          "Reduced client-side attack surface, simplified CSRF protection with native Laravel middleware, and kept voting forms fast on low-end mobile devices.",
      },
      {
        title: "Database-Level Uniqueness Over Application-Only Checks",
        decision:
          "Enforced composite unique constraints and InnoDB transactions on ballot writes alongside controller validation.",
        rationale:
          "Prevented race-condition duplicate votes even if a voter double-submits or scripts concurrent requests.",
      },
    ],
  },
  "beyond-the-grind": {
    role: "UI Designer & Full-Stack Developer",
    timeline: "Feb 2026 – Jul 2026",
    team: "Solo Build",
    tools: "Next.js, React, TypeScript, Tailwind CSS",
    attribution: "Solo Build",
    theme: "paper",
    tradeoffs: [
      {
        title: "Structured Critique Cards vs. Long-Form Blog Posts",
        decision:
          "Paired editorial coffee photography with standardized tasting scorebars (flavor clarity, ambiance, work-friendliness) and origin tags.",
        rationale:
          "Made cafes like Single Origin scannable at a glance while preserving the personal journal feel.",
      },
      {
        title: "Static Generation + Explicit Image Aspect Ratios",
        decision:
          "Pre-rendered cafe entries with Next.js Image optimization and locked photo container ratios.",
        rationale:
          "Eliminated cumulative layout shift (CLS) across image-heavy photo essays on mobile connections.",
      },
    ],
  },
  iconnect: {
    role: "Full-Stack Developer & UI/UX Designer",
    timeline: "Campus Initiative (PUP Santa Maria)",
    team: "Student Non-Profit Team",
    tools: "Web App, Relational DB, Role-Based Workflows",
    attribution: "Non-Profit Campus Initiative",
    theme: "paper",
    tradeoffs: [
      {
        title: "Unified Campus Portal vs. Separate Office Tools",
        decision:
          "Consolidated student clearance, facility reservations, and grievance ticketing under one authenticated student account.",
        rationale:
          "Removed repeated logins and let students track every office sign-off and ticket status in one place.",
      },
      {
        title: "Status-First Mobile Views Over Dense Admin Tables",
        decision:
          "Designed checklist cards for students while reserving filterable approval queues for office staff.",
        rationale:
          "Most students check clearance progress on phones between classes, while staff process batches on desktop.",
      },
    ],
  },
  worktrack: {
    role: "Full-Stack & Backend Developer",
    timeline: "Full-Stack Build",
    team: "Solo / Small Team Build",
    tools: "REST API, Relational DB, Render Deployment",
    attribution: "Solo Build",
    theme: "yellow",
    tradeoffs: [
      {
        title: "Dedicated Statutory Calculation Module vs. Inline SQL",
        decision:
          "Isolated Philippine statutory deduction brackets (SSS, PhilHealth, Pag-IBIG, withholding tax) into a pure, testable service layer.",
        rationale:
          "Made tax table updates straightforward and prevented floating-point rounding drift across payslips.",
      },
      {
        title: "Declarative Render Configuration vs. Manual Server Setup",
        decision:
          "Checked in repeatable Render build/start configuration and health-check routes.",
        rationale:
          "Ensured clean staging/production deployments without undocumented server tweaks.",
      },
    ],
  },
  devpaths: {
    role: "Founder, Curriculum Designer & Mentor",
    timeline: "Ongoing · Zypher Studio",
    team: "Zypher Studio Developer Group",
    tools: "Figma, Web Dev, C#, Java, Git/GitHub",
    attribution: "Community Mentorship Lead",
    theme: "paper",
    tradeoffs: [
      {
        title: "Project-Based Roadmaps vs. Lecture-Only Slides",
        decision:
          "Structured mentorship around small, shippable weekly builds in Web Dev, C#, and Java with guided code reviews.",
        rationale:
          "Junior students retained fundamentals faster when debugging real pull requests and UI prototypes together.",
      },
      {
        title: "Consistent Visual Guides for Beginners",
        decision:
          "Created clear Figma templates and step-by-step track cards so newcomers could see prerequisites at a glance.",
        rationale:
          "Lowered intimidation for first-year IT students joining their first developer community.",
      },
    ],
  },
};

export const FALLBACK_PROJECTS: PortfolioProject[] = [
  {
    id: "11111111-1111-4111-8111-111111111101",
    slug: "secure-vote-ph",
    title: "Secure Vote Ph",
    subtitle:
      "Electronic voting platform built for reliability, data integrity, and backend vulnerability mitigation.",
    roleFocus: "fullstack",
    summary:
      "Developed with PHP, Laravel, Tailwind CSS, Alpine.js, and MySQL—hardening authentication, ballot validation, and transactional vote tallying against common web vulnerabilities.",
    challengeMd: `### The Problem & Integrity Requirements
Campus and organization elections often rely on fragile spreadsheets or unhardened forms that break under concurrent traffic or expose ballot manipulation risks.

- **Duplicate & Replay Risks:** Unconstrained endpoints can allow double submissions during network retries or automated replay attempts.
- **Injection & Session Weaknesses:** Poorly sanitized inputs and weak session handling compromise voter trust.
- **Clarity Under Pressure:** Voters need an unmistakable confirmation flow on both desktop and mobile screens.`,
    solutionMd: `### UX Process & Hardened Voting Flow
Designed a calm, step-by-step ballot interface paired with strict server-side verification at every transition.

- **Clear Ballot Hierarchy:** Built accessible Tailwind CSS + Alpine.js candidate cards with explicit review-before-cast confirmation.
- **Defense-in-Depth Validation:** Applied CWPT and CTF lessons—enforcing CSRF tokens, parameterized Eloquent queries, strict role-based access control, and rate-limited login attempts.
- **Auditable Tallying:** Separated voter eligibility checks from tallied ballot records to support verifiable results.`,
    architectureMd: `### System Architecture & Tech Stack
- **Backend:** **PHP & Laravel** handling authenticated sessions, RBAC middleware, form request validation, and rate limiting.
- **Database:** **MySQL (InnoDB)** with transactional ballot writes, foreign keys, and composite uniqueness constraints preventing duplicate votes.
- **Frontend:** **Tailwind CSS + Alpine.js** for lightweight, responsive ballot selection and instant client feedback without heavy JS overhead.`,
    coverImageUrl: "/images/secure-vote-ph.svg",
    liveUrl: null,
    repoUrl: "https://github.com/itsZekiee",
    featured: true,
    sortOrder: 1,
    publishedAt: "2026-02-15T00:00:00.000Z",
    tags: [
      { id: "t1", name: "Full-Stack", category: "role" },
      { id: "t2", name: "PHP / Laravel", category: "tech" },
      { id: "t3", name: "MySQL", category: "tech" },
      { id: "t4", name: "Tailwind CSS", category: "ui" },
      { id: "t5", name: "Alpine.js", category: "ui" },
    ],
    metrics: [
      { id: "m1", label: "Duplicate vote blocks", value: "100%", tone: "mint" },
      { id: "m2", label: "Core stack", value: "Laravel", tone: "blue" },
      { id: "m3", label: "Security posture", value: "OWASP", tone: "peach" },
    ],
    caseMeta: PROJECT_CASE_META["secure-vote-ph"],
  },
  {
    id: "11111111-1111-4111-8111-111111111102",
    slug: "beyond-the-grind",
    title: "Beyond The Grind",
    subtitle:
      "Editorial Next.js & React journal documenting artisan coffee shops like Single Origin.",
    roleFocus: "both",
    summary:
      "A visual coffee culture web app pairing photography, structured tasting critiques, and responsive editorial layouts to help coffee lovers discover local specialty cafes.",
    challengeMd: `### The Problem & Editorial Opportunity
Cafe discovery on social feeds buries helpful context—like pour-over quality, seating comfort, and flavor notes—under ephemeral posts.

- **Unstructured Reviews:** Star ratings alone rarely explain *why* a specialty cafe like Single Origin stands out.
- **Image-Heavy Performance:** Photo-rich journals easily suffer from layout shifts and slow mobile loads if media sizing isn't disciplined.
- **Visual Warmth vs. Readability:** Editorial typography needs strong contrast across warm paper palettes.`,
    solutionMd: `### UX Process & Tactile Presentation
Designed a magazine-inspired layout that balances expressive coffee photography with scannable critique metadata.

- **Structured Critique System:** Standardized flavor clarity, ambiance, and work-friendliness meters alongside tasting-note tags.
- **Editorial Card Grid:** Built responsive Next.js & React components that keep photo aspect ratios crisp across mobile and desktop viewports.
- **Fast Discovery:** Organized entries by brew style, origin notes, and location for effortless browsing.`,
    architectureMd: `### System Architecture & Tech Stack
- **Frontend:** **Next.js (App Router)**, **React**, and **TypeScript** for type-safe cafe entry models and fast page transitions.
- **Styling & Layout:** **Tailwind CSS** with custom warm editorial tokens, explicit image dimensions to prevent CLS, and accessible contrast ratios.
- **Rendering:** Static/ISR-friendly content structure ensuring rapid First Contentful Paint for photo-led pages.`,
    coverImageUrl: "/images/beyond-the-grind.svg",
    liveUrl: null,
    repoUrl: "https://github.com/itsZekiee",
    featured: true,
    sortOrder: 2,
    publishedAt: "2026-07-01T00:00:00.000Z",
    tags: [
      { id: "t6", name: "Full-Stack + UI", category: "role" },
      { id: "t7", name: "Next.js", category: "tech" },
      { id: "t8", name: "React", category: "tech" },
      { id: "t9", name: "Editorial UI", category: "ui" },
    ],
    metrics: [
      { id: "m4", label: "Layout shift target", value: "0 CLS", tone: "mint" },
      { id: "m5", label: "Framework", value: "Next.js", tone: "blue" },
      { id: "m6", label: "Critique dimensions", value: "3+", tone: "peach" },
    ],
    caseMeta: PROJECT_CASE_META["beyond-the-grind"],
  },
  {
    id: "11111111-1111-4111-8111-111111111103",
    slug: "iconnect",
    title: "iConnect",
    subtitle:
      "Non-profit campus portal for PUP Santa Maria Bulacan digitalizing clearance, facilities, and grievances.",
    roleFocus: "both",
    summary:
      "A student-centered non-profit web application replacing manual paper queues with digital student clearance tracking, facility reservations, and structured grievance ticketing.",
    challengeMd: `### The Problem & Campus Friction
Students and campus offices at PUP Santa Maria Bulacan handled clearance sign-offs, room bookings, and student concerns across disconnected paper forms.

- **Long Clearance Queues:** Students had to walk between offices just to check whether a requirement was still pending.
- **Reservation Conflicts:** Manual room logs made double-booked venues hard to catch early.
- **Opaque Follow-Ups:** Submitted grievances lacked clear ticket numbers and status tracking.`,
    solutionMd: `### UX Process & Workflow Digitalization
Mapped student and office-staff journeys to turn three high-friction campus routines into transparent digital workflows.

- **Student Clearance Tracker:** Clear checklist showing each required office and live approval status.
- **Conflict-Aware Facility Booking:** Structured time-slot reservation requests with admin approval states.
- **Grievance Ticketing:** Trackable ticket IDs routing student concerns to the appropriate campus office.`,
    architectureMd: `### System Architecture & Tech Stack
- **Role-Based Access Control:** Separate views and permissions for Students, Office Approvers, and Campus Administrators.
- **Relational Workflow Schema:** Normalized tables linking student profiles, clearance sign-off items, facility bookings, and ticket status logs.
- **Responsive Web UI:** Built mobile-first so students can check clearance and ticket updates on campus Wi-Fi or mobile data.`,
    coverImageUrl: "/images/iconnect.svg",
    liveUrl: null,
    repoUrl: "https://github.com/itsZekiee",
    featured: true,
    sortOrder: 3,
    publishedAt: "2025-10-15T00:00:00.000Z",
    tags: [
      { id: "t6", name: "Full-Stack + UI", category: "role" },
      { id: "t10", name: "Non-Profit", category: "ui" },
      { id: "t11", name: "RBAC Workflows", category: "tech" },
      { id: "t12", name: "UI/UX Design", category: "ui" },
    ],
    metrics: [
      { id: "m7", label: "Core workflows", value: "3", tone: "blue" },
      { id: "m8", label: "Campus scope", value: "PUP-SM", tone: "peach" },
      { id: "m9", label: "Paper forms replaced", value: "Digital", tone: "mint" },
    ],
    caseMeta: PROJECT_CASE_META.iconnect,
  },
  {
    id: "11111111-1111-4111-8111-111111111104",
    slug: "worktrack",
    title: "WorkTrack",
    subtitle:
      "Time management and payroll system with REST API architecture and statutory tax deductions.",
    roleFocus: "fullstack",
    summary:
      "Full-stack attendance and payroll application automating shift tracking, Philippine statutory tax deduction calculations, and repeatable Render deployment workflows.",
    challengeMd: `### The Problem & Payroll Accuracy
Manual timesheet aggregation and spreadsheet-based statutory deductions are error-prone and difficult to audit.

- **Calculation Drift:** Mixing overtime rules with statutory brackets (SSS, PhilHealth, Pag-IBIG, withholding tax) leads to inconsistent payslips.
- **Tight Coupling:** Hardcoding payroll math inside UI forms makes updates brittle.
- **Deployment Friction:** Environments break when build commands and env vars aren't standardized.`,
    solutionMd: `### Engineering & Clean API Design
Structured WorkTrack around clean REST endpoints and transparent payslip breakdowns.

- **Timesheet & Shift Logging:** Validated clock-in/out records with supervisor approval states.
- **Statutory Deduction Engine:** Dedicated calculation layer generating itemized gross-to-net payslip previews.
- **Cloud-Ready Delivery:** Configured Render deployment settings and health checks for reliable hosting.`,
    architectureMd: `### System Architecture & Tech Stack
- **REST API Architecture:** Resource-oriented endpoints for employees, timesheets, payroll runs, and payslips with input validation.
- **Relational Persistence:** Structured schema enforcing referential integrity between shifts, pay periods, and deduction snapshots.
- **Deployment:** Configured for **Render** with environment-driven secrets and repeatable production builds.`,
    coverImageUrl: "/images/worktrack.svg",
    liveUrl: null,
    repoUrl: "https://github.com/itsZekiee",
    featured: true,
    sortOrder: 4,
    publishedAt: "2025-08-20T00:00:00.000Z",
    tags: [
      { id: "t1", name: "Full-Stack", category: "role" },
      { id: "t13", name: "REST API", category: "tech" },
      { id: "t14", name: "Payroll Logic", category: "tech" },
      { id: "t15", name: "Render", category: "tech" },
    ],
    metrics: [
      { id: "m10", label: "API architecture", value: "REST", tone: "blue" },
      { id: "m11", label: "Deduction engine", value: "Statutory", tone: "peach" },
      { id: "m12", label: "Cloud deploy", value: "Render", tone: "mint" },
    ],
    caseMeta: PROJECT_CASE_META.worktrack,
  },
  {
    id: "11111111-1111-4111-8111-111111111105",
    slug: "devpaths",
    title: "DevPaths – Future Developers",
    subtitle:
      "Zypher Studio mentorship program training junior students in web development, C#, and Java.",
    roleFocus: "ui",
    summary:
      "Founded and designed structured learning tracks, Figma UI workshops, and hands-on coding mentorship helping junior IT students bridge classroom theory and real-world software builds.",
    challengeMd: `### The Problem & Student Learning Gap
Many first- and second-year IT students struggle to connect introductory syntax with building real web and desktop applications.

- **Overwhelming Roadmaps:** Beginners bounce between tutorials without a structured path or feedback loop.
- **Design-to-Code Gap:** Student projects often skip wireframing, accessibility, and clean component structure.`,
    solutionMd: `### Curriculum Design & Hands-On Mentorship
Under **Zypher Studio Developer Group**, we launched three focused mentorship tracks with visual guides and peer code reviews.

- **Web Dev & UI Track:** Taught Figma wireframing, semantic HTML/CSS, Tailwind, and JavaScript fundamentals.
- **C# & Java Tracks:** Guided object-oriented foundations, problem solving, and structured mini-projects.
- **Peer Review Culture:** Introduced Git/GitHub pull requests and constructive UI/code critiques early.`,
    architectureMd: `### Program Structure & Delivery
- **3 Core Tracks:** Modular syllabi spanning **Web Development**, **C#**, and **Java**.
- **Design & Repo Templates:** Reusable Figma starter kits and GitHub starter repositories so mentees focus on core concepts.
- **Community Ops:** Weekly coding clinics, showcase sessions, and collaborative student capstone builds.`,
    coverImageUrl: "/images/devpaths.svg",
    liveUrl: null,
    repoUrl: "https://github.com/itsZekiee",
    featured: true,
    sortOrder: 5,
    publishedAt: "2025-06-10T00:00:00.000Z",
    tags: [
      { id: "t16", name: "UI & Systems", category: "role" },
      { id: "t17", name: "Mentorship", category: "ui" },
      { id: "t18", name: "Web Dev · C# · Java", category: "tech" },
      { id: "t19", name: "Figma", category: "ui" },
    ],
    metrics: [
      { id: "m13", label: "Core tracks", value: "3", tone: "mint" },
      { id: "m14", label: "Community", value: "Zypher", tone: "blue" },
      { id: "m15", label: "Focus", value: "Web/C#/Java", tone: "pink" },
    ],
    caseMeta: PROJECT_CASE_META.devpaths,
  },
];

export const FALLBACK_EXPERIENCES: PortfolioExperience[] = [
  {
    id: "22222222-2222-4222-8222-222222222201",
    companyName: "VastResult, Inc.",
    companyLogoUrl: null,
    roleTitle: "Web Developer & UI/UX Designer (OJT)",
    discipline: "both",
    location: "Philippines",
    startDate: "2026-03-01",
    endDate: "2026-06-01",
    sortOrder: 1,
    highlightsJson: {
      attribution: "team",
      designResponsibilities: [
        "Designed end-to-end UI/UX user journeys and responsive layouts tailored for both desktop and mobile users.",
        "Crafted custom CSS themes and visual refinements aligned with client brand guidelines and usability standards.",
      ],
      engineeringResponsibilities: [
        "Built and maintained cross-browser, mobile-responsive web applications and custom plugin integrations.",
        "Implemented technical SEO improvements and asset/load-time optimizations to improve page responsiveness.",
      ],
      outcomes: [
        "Cross-browser & mobile-ready web deliverables shipped during OJT",
        "Improved page load performance and on-page SEO structure",
      ],
    },
  },
  {
    id: "22222222-2222-4222-8222-222222222202",
    companyName: "Zypher Studio Developer Group",
    companyLogoUrl: null,
    roleTitle: "Founder & DevPaths Mentor",
    discipline: "both",
    location: "PUP Santa Maria Bulacan",
    startDate: "2024-06-01",
    endDate: null,
    sortOrder: 2,
    highlightsJson: {
      attribution: "lead",
      designResponsibilities: [
        "Created Figma starter kits, visual learning roadmaps, and UI critique sessions for junior student developers.",
        "Guided students on layout hierarchy, responsive CSS, and practical user flows.",
      ],
      engineeringResponsibilities: [
        "Founded the student developer group and led the DevPaths – Future Developers mentorship program.",
        "Mentored junior students across Web Development, C#, Java, and Git/GitHub collaboration workflows.",
      ],
      outcomes: [
        "Launched 3 structured learning tracks (Web Dev, C#, Java)",
        "Built a peer-led student engineering community at PUP Santa Maria",
      ],
    },
  },
];

export const FALLBACK_PLAYGROUND_ITEMS: PortfolioPlaygroundItem[] = [
  {
    id: "33333333-3333-4333-8333-333333333301",
    slug: "token-workbench",
    title: "Design Token & Contrast Workbench",
    description:
      "Live CSS-variable playground to tweak pastel sticky tones, border radius, and ink while checking real-time WCAG AA/AAA contrast ratios.",
    demoType: "component",
    previewUrl: "/playground#token-workbench",
    sourceUrl: "https://github.com/itsZekiee",
    isVisible: true,
    createdAt: "2026-02-18T00:00:00.000Z",
    stickerLabel: "design tokens",
    tone: "yellow",
  },
  {
    id: "33333333-3333-4333-8333-333333333302",
    slug: "kinetic-ink-field",
    title: "Kinetic Ink & Paper Flow Field",
    description:
      "Interactive HTML5 Canvas vector-field sketch inspired by risograph prints and plotter pens. Reacts smoothly to pointer movement and pauses under reduced motion.",
    demoType: "shader",
    previewUrl: "/playground#kinetic-ink-field",
    sourceUrl: "https://github.com/itsZekiee",
    isVisible: true,
    createdAt: "2026-01-25T00:00:00.000Z",
    stickerLabel: "canvas sketch",
    tone: "blue",
  },
  {
    id: "33333333-3333-4333-8333-333333333303",
    slug: "api-resilience-sandbox",
    title: "Serverless Rate-Limit & Cache Simulator",
    description:
      "Calls live POST /api/playground/run to inspect Zod payload validation, hashed-subnet sliding-window rate limits, and cache vs. query responses.",
    demoType: "sandbox",
    previewUrl: "/playground#api-resilience-sandbox",
    sourceUrl: "https://github.com/itsZekiee",
    isVisible: true,
    createdAt: "2026-03-02T00:00:00.000Z",
    stickerLabel: "live api",
    tone: "mint",
  },
];
