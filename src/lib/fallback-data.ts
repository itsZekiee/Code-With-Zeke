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
    | "Open-Source Build"
    | "Open-Source · Zypher Studio"
    | "Academic / Capstone Build"
    | "Non-Profit Campus Initiative"
    | "Community Mentorship Lead"
    | "Team / OJT Contribution";
  theme: "dark" | "yellow" | "paper";
  coverFit?: "cover" | "cover-left" | "contain";
  coverBg?: string;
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
  colony: {
    role: "Founder, Full-Stack Developer & UI Designer",
    timeline: "2026 · Zypher Studio",
    team: "CodeWithZeke & Zypher Studio",
    tools: "React, TypeScript, Vite, Tailwind CSS, Interactive 3D",
    attribution: "Open-Source · Zypher Studio",
    theme: "dark",
    coverFit: "cover",
    tradeoffs: [
      {
        title: "Specialized Ant-Species Agents vs. One Generalist Bot",
        decision:
          "Split the suite into focused tracks—Red Team (Bullet Ant), Blue Team (Turtle Ant), Yellow Team (Carpenter & Leafcutter), and UI/UX & Frontend (Weaver Ant).",
        rationale:
          "Scoped personas enforce clearer guardrails, deterministic CLI/API contracts, and cleaner output artifacts (SARIF, diffs, design tokens) than a single unconstrained prompt.",
      },
      {
        title: "Interactive Live-3D Showcase Paired with Crisp CLI Docs",
        decision:
          "Anchored the landing experience around an orbitable 3D Colony Core unit alongside immediate quickstart commands and dispatch endpoint specs.",
        rationale:
          "Gives engineers an unforgettable visual identity while keeping developer onboarding and agent inspection one click away.",
      },
    ],
  },
  "turtle-ant-defender": {
    role: "Creator, Security Engineer & Full-Stack Developer",
    timeline: "Dec 2026 · Zypher Studio",
    team: "CodeWithZeke & Zypher Studio",
    tools: "Go 1.22+, TypeScript, React, Read-Only Local API",
    attribution: "Open-Source · Zypher Studio",
    theme: "yellow",
    coverFit: "cover-left",
    coverBg: "#0C0C0C",
    tradeoffs: [
      {
        title: "Zero-Dependency Go Orchestrator vs. Heavy Runtime Stack",
        decision:
          "Built the core CLI scanner in pure Go 1.22+ paired with an optional TypeScript/React Web UI backed by a local read-only API server.",
        rationale:
          "Produces a fast, portable binary with predictable CI/CD exit codes while still giving teams a rich visual report explorer when needed.",
      },
      {
        title: "Strict Defensive-Only Scope & Automatic Secret Redaction",
        decision:
          "Restricted runtime probes to loopback addresses unless explicitly allowlisted via --allow-host and redacted detected credentials before persisting reports.",
        rationale:
          "Prevents accidental offensive scanning or leaking sensitive keys into CI artifacts and shared diagnostic reports.",
      },
    ],
  },
  "fun-shot-photo-booth": {
    role: "Creator, Full-Stack Developer & UI Designer",
    timeline: "Dec 2026",
    team: "Solo Open-Source Build",
    tools: "Next.js, TypeScript, HTML5 Canvas, ffmpeg.wasm, PostgreSQL, S3/R2, Resend",
    attribution: "Open-Source Build",
    theme: "paper",
    coverFit: "cover",
    tradeoffs: [
      {
        title: "In-Browser Canvas & ffmpeg.wasm Export vs. Server-Side Rendering",
        decision:
          "Composed 1200×3200px dual-column photo strips and MP4 reels directly on the client with HTML5 Canvas and ffmpeg.wasm, backed by CORS-safe pre-signed object URLs.",
        rationale:
          "Kept the entire app free and Hobby-tier friendly on Vercel with zero media-transcoding server bills while giving users instant PNG/JPG/MP4 downloads.",
      },
      {
        title: "Privacy-First 48-Hour Auto-Cleanup & Mirrored Ghost Guide",
        decision:
          "Layered a 4-tier viewfinder (mirrored ghost guide + slot cutout overlay) for Person 2 and enforced 48-hour session expiration via cron + R2 lifecycle rules.",
        rationale:
          "Made remote pose-matching intuitive for long-distance duos while ensuring private raw captures never linger indefinitely in cloud storage.",
      },
    ],
  },
  "bullet-ant-attacker": {
    role: "Creator, Security Engineer & Full-Stack Developer",
    timeline: "Dec 2026 · Zypher Studio",
    team: "CodeWithZeke & Zypher Studio",
    tools: "Python, TypeScript, OPA (Rego), SQLite, Docker / gVisor, SARIF",
    attribution: "Open-Source · Zypher Studio",
    theme: "dark",
    coverFit: "contain",
    coverBg: "#191A1C",
    tradeoffs: [
      {
        title: "Mandatory Scope Allowlists & Tier 3 [y/N] Gates vs. Unattended Scans",
        decision:
          "Enforced YAML scope manifests (bullet-ant.scope.yaml), OPA Rego policies, RPS caps, circuit breakers, and explicit human-in-the-loop approvals before active checks.",
        rationale:
          "Ensures adversarial diagnostics remain strictly within written Rules of Engagement and unconditionally blocks cloud metadata endpoints.",
      },
      {
        title: "Sandboxed Tool Adapters & SHA-256 Hash-Chained Audit Logs",
        decision:
          "Isolated workers (Semgrep, Gitleaks, Trivy, OSV-Scanner, Playwright, Promptfoo) in rootless Docker/gVisor sandboxes and recorded runs in SQLite with SHA-256 hash chains.",
        rationale:
          "Delivers reproducible, tamper-evident compliance evidence and standardized JSON/SARIF/Markdown outputs for engineering triage.",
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
    slug: "colony",
    title: "Colony",
    subtitle:
      "Open-source AI agent suite uniting specialized ant-species agents for modern builders and security teams.",
    roleFocus: "both",
    summary:
      "An Apache-2.0 open-source AI agent platform built by CodeWithZeke & Zypher Studio—pairing an interactive live-3D web showcase with specialized Red Team, Blue Team, Yellow Team, and UI/UX & Frontend agents.",
    challengeMd: `### The Problem & Fragmented Agent Tooling
Modern engineering and security teams juggle disconnected scripts for pre-launch hardening, authorized offensive testing, API contract syncing, and frontend accessibility audits.

- **Unscoped Generalist Agents:** One-size-fits-all AI assistants lack clear authorization boundaries and deterministic CI/CD deliverables.
- **Poor Developer Discoverability:** Security and builder tools rarely present clear CLI examples, dispatch APIs, and output artifacts in one cohesive interface.
- **Disconnected Tracks:** Red Team, Blue Team, and Frontend workflows often run in silos without a shared remediation loop.`,
    solutionMd: `### UX Process & Specialized Agent Architecture
Designed **Colony** around a memorable ant-species taxonomy where each agent has a distinct mission, workflow stage, and safety boundary.

- **Four Purpose-Built Tracks:** Organized agents across **Red Team** (Bullet Ant), **Blue Team** (Turtle Ant, Trap-Jaw Ant, Honeypot Ant), **Yellow Team** (Carpenter Ant, Leafcutter Ant), and **UI/UX & Frontend** (Weaver Ant).
- **Interactive Live-3D Showcase:** Built an orbitable 3D Colony Core centerpiece with light/dark theme switching, unit stepping, and clear visual hierarchy.
- **Actionable Developer Onboarding:** Surfaced ready-to-run CLI invocations, REST dispatch endpoints, and structured outputs (SARIF, JSON, diffs, design tokens) directly in the UI.`,
    architectureMd: `### System Architecture & Tech Stack
- **Frontend:** **React**, **TypeScript**, **Vite**, and **Tailwind CSS** powering the responsive web platform and theme-aware documentation views.
- **Interactive 3D:** Real-time orbitable 3D Colony Core showcase with double-click reset and smooth hardware-accelerated controls.
- **Ecosystem Integration:** Unified hub connecting standalone open-source agents (**Turtle Ant - Defender**, **Bullet Ant - Attacker**, and upcoming builder units) under an **Apache-2.0** license, deployed on **Vercel**.`,
    coverImageUrl: "/images/colony.png",
    liveUrl: "https://colony-open-source-ai-agent-suite.vercel.app/",
    repoUrl: "https://github.com/itsZekiee/Colony-Open-Source-AI-Agent-Suite",
    featured: true,
    sortOrder: 3,
    publishedAt: "2026-12-12T00:00:00.000Z",
    tags: [
      { id: "t10", name: "Full-Stack + UI", category: "role" },
      { id: "t11", name: "React / TypeScript", category: "tech" },
      { id: "t12", name: "AI Agent Suite", category: "tech" },
      { id: "t13", name: "Live 3D UI", category: "ui" },
      { id: "t14", name: "Apache-2.0", category: "ui" },
    ],
    metrics: [
      { id: "m7", label: "Agent tracks", value: "4", tone: "blue" },
      { id: "m8", label: "Interactive core", value: "Live 3D", tone: "peach" },
      { id: "m9", label: "License", value: "Apache-2.0", tone: "mint" },
    ],
    caseMeta: PROJECT_CASE_META.colony,
  },
  {
    id: "11111111-1111-4111-8111-111111111104",
    slug: "turtle-ant-defender",
    title: "Turtle Ant - Defender",
    subtitle:
      "Open-source defensive-only cybersecurity testing and diagnostic agent across 10 priority-ranked security categories.",
    roleFocus: "fullstack",
    summary:
      "A blue-team Go CLI orchestrator and TypeScript/React Web UI that audits source code, configs, dependencies, and authorized runtime behavior—auto-redacting leaked secrets and generating actionable reports.",
    challengeMd: `### The Problem & Pre-Launch Security Blind Spots
Developers shipping fast often miss authorization gaps, leaked secrets, dependency CVEs, or unsafe cookie/CORS defaults until after deployment.

- **Noisy Point Tools:** Stitching together separate linters, secret scanners, and header checkers creates fragmented output with inconsistent severity rankings.
- **Accidental Secret Exposure:** Naive scanners dump raw discovered tokens straight into CI logs and report files.
- **Unsafe Active Probing:** Many security tools blur the line between defensive diagnostics and destructive offensive payloads.`,
    solutionMd: `### Engineering & Defensive-Only Diagnostic Workflow
Built **Turtle Ant - Defender** as a strictly blue-hat diagnostic agent with an interactive terminal menu and local Web UI.

- **10 Priority-Ranked Categories:** Maps every finding across Broken Access Control, Leaked Secrets, Injection Flaws, Supply Chain, Auth/Sessions, SSRF/Uploads, Business Logic, Race Conditions, Crypto/Transport, and Deserialization/CSRF.
- **Built-In Safety Guardrails:** Never executes offensive exploits, automatically redacts detected secrets before writing reports, and confines runtime checks to loopback hosts unless allowlisted via \`--allow-host\`.
- **Interactive CLI + Local Web UI:** Supports direct scanning of local directories or pasted Git repositories, synthetic 10-category sample reports, baseline/allowlist management, and CI/CD exit codes.`,
    architectureMd: `### System Architecture & Tech Stack
- **CLI Orchestrator:** **Go 1.22+** core with zero external Go dependencies in Phase 1, delivering fast static, config, dependency, and defensive runtime scans.
- **Local Web UI & API:** **TypeScript & React** diagnostic dashboard served via a local read-only API server (\`serve\` command) for interactive report review.
- **CI/CD & Artifacts:** Structured diagnostic outputs, baseline suppression workflows, and deterministic exit codes for automated release gating.`,
    coverImageUrl: "/images/turtle-ant-defender.png",
    liveUrl: null,
    repoUrl: "https://github.com/itsZekiee/Turtle-Ant-Defender",
    featured: true,
    sortOrder: 4,
    publishedAt: "2026-12-11T00:00:00.000Z",
    tags: [
      { id: "t15", name: "Full-Stack", category: "role" },
      { id: "t16", name: "Go CLI", category: "tech" },
      { id: "t17", name: "TypeScript / React", category: "tech" },
      { id: "t18", name: "Blue Team Security", category: "tech" },
    ],
    metrics: [
      { id: "m10", label: "Security categories", value: "10", tone: "blue" },
      { id: "m11", label: "Core stack", value: "Go + TS", tone: "peach" },
      { id: "m12", label: "Guardrail posture", value: "Blue-Hat", tone: "mint" },
    ],
    caseMeta: PROJECT_CASE_META["turtle-ant-defender"],
  },
  {
    id: "11111111-1111-4111-8111-111111111105",
    slug: "fun-shot-photo-booth",
    title: "Fun Shot Photo Booth",
    subtitle:
      "Free, open-source dual-column (2×4, 1200×3200px) social photobooth web app for friends and long-distance duos.",
    roleFocus: "both",
    summary:
      "Built with Next.js, TypeScript, HTML5 Canvas, and ffmpeg.wasm—Person 1 shoots four poses on the left, invites a friend via link or automated email to pose-match on the right, customizes frames/fonts/audio, and exports PNG/JPG/MP4 right in the browser.",
    challengeMd: `### The Problem & Long-Distance Photobooth Friction
Friends and long-distance duos love physical photobooth strips, yet existing web photobooths are single-user, paywalled, or strip away creative frame customization.

- **Hard to Pose-Match Remotely:** Without a live visual reference, a second person shooting later cannot align gestures, framing, or eye lines across columns.
- **CORS & Media Export Pitfalls:** Compositing cloud-hosted photos with custom transparent PNG frames and audio into crisp downloads often taints HTML5 canvases or requires costly backend video servers.
- **Privacy Concerns:** Raw webcam captures should not stay publicly accessible or linger indefinitely in cloud storage.`,
    solutionMd: `### UX Process & Dual-Column Capture Experience
Crafted an editorial, zero-paywall photobooth flow engineered around collaboration, tactile frames, and browser-native exports.

- **4-Layer Pose-Matching Viewfinder:** Person 2 shoots \`R1\`–\`R4\` using a live video feed, adjustable horizontally mirrored ghost guide (\`0–60%\` opacity + blend toggle), locked slot frame cutout overlay, and HUD controls.
- **Frame Studio & Automated Invites:** Supports custom transparent PNG frame uploads, font & caption styling, song snippet attachment, private \`/b/{slug}\` invite links, and automated **Resend** invite & thank-you emails.
- **Instant Client-Side Exports:** Renders high-res \`1200×3200px\` **PNG / JPG** strips and **MP4** videos directly in the browser with optional opt-in to the community gallery.`,
    architectureMd: `### System Architecture & Tech Stack
- **Application & UI:** **Next.js**, **TypeScript**, **Tailwind CSS**, and **HTML5 Canvas** with locked \`FrameManifest\` crop geometry and CORS-safe image loading.
- **In-Browser Media Engine:** **ffmpeg.wasm** bundled for client-side MP4 video + audio muxing with zero server transcoding load.
- **Backend, Storage & Lifecycle:** **PostgreSQL** (Supabase/Neon in prod, zero-config PGlite locally), **S3 / Cloudflare R2** private pre-signed URLs, **Resend** transactional email, and automated **48-hour cleanup** via Vercel Cron, GitHub Actions, and bucket lifecycle rules.`,
    coverImageUrl: "/images/fun-shot-photo-booth.png",
    liveUrl: "https://fun-shot.vercel.app/",
    repoUrl: "https://github.com/itsZekiee/Fun-Shot-Photo-Booth-Web-App",
    featured: true,
    sortOrder: 5,
    publishedAt: "2026-12-06T00:00:00.000Z",
    tags: [
      { id: "t19", name: "Full-Stack + UI", category: "role" },
      { id: "t20", name: "Next.js / TypeScript", category: "tech" },
      { id: "t21", name: "HTML5 Canvas", category: "ui" },
      { id: "t22", name: "ffmpeg.wasm", category: "tech" },
      { id: "t23", name: "PostgreSQL / R2", category: "tech" },
    ],
    metrics: [
      { id: "m13", label: "Strip layout", value: "2×4 HD", tone: "mint" },
      { id: "m14", label: "Browser export", value: "PNG/MP4", tone: "blue" },
      { id: "m15", label: "Auto-cleanup TTL", value: "48h", tone: "pink" },
    ],
    caseMeta: PROJECT_CASE_META["fun-shot-photo-booth"],
  },
  {
    id: "11111111-1111-4111-8111-111111111106",
    slug: "bullet-ant-attacker",
    title: "Bullet Ant - Attacker",
    subtitle:
      "Open-source AI agent for authorized cybersecurity attack testing and 9-domain diagnostics with Tier 1–3 guardrails.",
    roleFocus: "fullstack",
    summary:
      "An open-source Python & TypeScript authorized security diagnostic and triage workbench covering web, API, auth, supply chain, cloud/container, and conditional AI/LLM flaws—backed by OPA Rego policies, scope allowlists, sandboxed workers, and SHA-256 audit logs.",
    challengeMd: `### The Problem & Guardrails for Offensive Testing
Automated security agents can accelerate vulnerability discovery, yet running active tests without strict scope enforcement risks out-of-bounds traffic, noisy false positives, and missing audit trails.

- **Scope Creep & Rate Spikes:** Unbounded scanners can hit unauthorized hosts, cloud metadata endpoints, or overwhelm staging APIs.
- **Fragmented Domain Coverage:** Assessing access control, secrets, XSS/injection, OpenAPI business logic, IaC posture, and LLM prompt boundaries usually requires half a dozen separate workflows.
- **Compliance & Triage Gaps:** Security teams need human approval checkpoints and verifiable audit integrity before acting on findings.`,
    solutionMd: `### Engineering & Authorized-Use Guardrail Architecture
Engineered **Bullet Ant - Attacker** around strict safety gates by default, pairing a rich interactive terminal workbench with a Web Triage & Approval Dashboard.

- **9 Vulnerability Domains:** Orchestrates specialized workers across Broken Access Control, Leaked Secrets, XSS & Injection, Auth/Session Hygiene, Supply Chain CVEs, SSRF & Webhooks, API/Business Logic, Cloud/Container Posture, and conditional AI/LLM Feature Attacks.
- **Multi-Layer Guardrails:** Enforces \`bullet-ant.scope.yaml\` origin/path allowlists, Rules of Engagement (ROE) windows, **Open Policy Agent (Rego)** rules, RPS caps, circuit breakers, and mandatory Tier 3 \`[y/N]\` human approvals.
- **Auditable Triage Outputs:** Tracks scan runs in SQLite with tamper-evident **SHA-256 hash-chained audit logs** and exports **JSON, SARIF, and Markdown** reports.`,
    architectureMd: `### System Architecture & Tech Stack
- **Core Orchestrator & Policy:** **Python** diagnostic engine with **Open Policy Agent (Rego)** guardrail evaluation and **SQLite** run & audit persistence.
- **Web Triage Dashboard:** **TypeScript** interface for inspecting findings, attestations, sandbox plans, and Tier 1–3 approval states.
- **Sandboxed Adapters:** Isolated rootless **Docker / gVisor / Firecracker** worker execution wrapping industry adapters including \`Semgrep\`, \`Gitleaks\`, \`OSV-Scanner\`, \`Trivy\`, \`Checkov\`, \`Playwright\`, \`Schemathesis\`, \`Promptfoo\`, and \`Garak\`.`,
    coverImageUrl: "/images/bullet-ant-attacker.png",
    liveUrl: null,
    repoUrl: "https://github.com/itsZekiee/Bullet-Ant-Agent",
    featured: true,
    sortOrder: 6,
    publishedAt: "2026-12-11T00:00:00.000Z",
    tags: [
      { id: "t24", name: "Full-Stack", category: "role" },
      { id: "t25", name: "Python", category: "tech" },
      { id: "t26", name: "TypeScript", category: "tech" },
      { id: "t27", name: "OPA / Rego", category: "tech" },
      { id: "t28", name: "Red Team Guardrails", category: "tech" },
    ],
    metrics: [
      { id: "m16", label: "Attack domains", value: "9", tone: "peach" },
      { id: "m17", label: "Approval gates", value: "Tier 1–3", tone: "blue" },
      { id: "m18", label: "Audit integrity", value: "SHA-256", tone: "mint" },
    ],
    caseMeta: PROJECT_CASE_META["bullet-ant-attacker"],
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
