export const siteConfig = {
  name: "Luis Alberto Colón Sanchez",
  role: "Software Developer & IT Professional",
  email: "luis@nodelinktechnologies.com",
  github: "https://github.com/lcolon231",
  linkedin: "https://www.linkedin.com/in/luiscolon31/",
  location: "Tampa, Florida",
  resumeUrl: "/resume.pdf",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups = [
  {
    category: "Frontend",
    skills: ["HTML5 & CSS3", "JavaScript (ES6+)", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend & APIs",
    skills: ["Node.js", "Python", "FastAPI", "REST API Design", "SQL / SQLite", "SQLAlchemy", "Prisma"],
  },
  {
    category: "Data & Machine Learning",
    skills: ["Pandas", "NumPy", "Scikit-learn", "GaussianNB & Decision Trees", "K-Means Clustering", "R", "Apriori Association Rules"],
  },
  {
    category: "Blockchain",
    skills: ["Solidity", "Hardhat", "Ethereum (Sepolia)", "Alchemy", "ethers.js"],
  },
  {
    category: "Cloud & Infrastructure",
    skills: ["AWS EC2 / VPC", "IAM Policies", "CloudWatch", "Auto Scaling", "Vercel", "Microsoft 365", "Google Workspace"],
  },
  {
    category: "Networking",
    skills: ["VLANs & Subnetting", "Ubiquiti / UniFi", "VPNs", "Firewall Rules", "DNS & DHCP", "TCP/IP"],
  },
  {
    category: "Security",
    skills: ["SPF / DKIM / DMARC", "SSL / TLS", "Endpoint Protection", "Vulnerability Scanning", "Security Auditing", "Suricata", "Zeek"],
  },
  {
    category: "Tools & Platforms",
    skills: ["Git & GitHub", "VS Code", "PyCharm", "Atera RMM", "SuperOps", "Acronis"],
  },
];

export type Project = {
  number: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  keyFeatures?: string[];
};

export const projects: Project[] = [
  {
    number: "01",
    title: "ClientPulse",
    tagline: "Multi-tenant MSP monitoring dashboard with database-level security",
    description:
      "A production-ready SaaS dashboard for Managed Service Providers (MSPs) to monitor client health, ticket queues, and SLA metrics through a centralized pane. Data isolation is strictly enforced at the database layer using PostgreSQL Row-Level Security (RLS), ensuring robust multi-tenancy. Built with a modern stack featuring schema-first validation, automated CSV parsing, and secure PKCE authentication flows.",
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL RLS", "Prisma", "Tailwind CSS", "Zod"],
    featured: true,
    keyFeatures: [
      "Multi-tenant architecture with Postgres Row-Level Security (RLS)",
      "Real-time client health monitoring (Devices, Tickets, Backups)",
      "SLA metric tracking and enforcement",
      "Secure authentication via Supabase (PKCE flow)",
      "Schema-first validation with Zod and Prisma",
    ],
  },
  {
    number: "02",
    title: "NIDS Dashboard",
    tagline: "Machine learning intrusion detection with a live Raspberry Pi sensor",
    description:
      "A network intrusion detection system that scores live traffic using GaussianNB, Decision Tree, and K-Means models trained on the NSL-KDD dataset, alongside a live Apriori association-rules pipeline. A Raspberry Pi 5 sensor running Suricata 7 and Zeek 8.2 (with hardened SSH) was deployed end-to-end, feeding real network traffic to the FastAPI ML backend through a custom transform script and a POST /score/live endpoint.",
    tech: ["FastAPI", "Next.js", "Scikit-learn", "Raspberry Pi", "Suricata", "Zeek"],
    featured: true,
    keyFeatures: [
      "GaussianNB, Decision Tree, and K-Means models trained on NSL-KDD",
      "Live Apriori association-rules pipeline",
      "Raspberry Pi 5 sensor with Suricata 7 + Zeek 8.2 and hardened SSH",
      "Custom transform script feeding live traffic to a POST /score/live endpoint",
    ],
  },
  {
    number: "03",
    title: "HIPAA Compliance Tracker",
    tagline: "Compliance task tracking across HIPAA and NIST frameworks for healthcare SMBs",
    description:
      "A web application built for NodeLink Technologies' medical office clients that tracks 92 compliance tasks across three frameworks — the HIPAA Security Rule, the HIPAA Privacy Rule, and the NIST Cybersecurity Framework. Replaces manual spreadsheet tracking with a structured, repeatable workflow for SMB healthcare clients. Passed a full security audit with no leaked secrets and shipped with complete README and repository documentation.",
    tech: ["Next.js 15", "TypeScript", "Prisma", "Supabase", "shadcn/ui"],
    keyFeatures: [
      "92 compliance tasks tracked across HIPAA Security Rule, Privacy Rule, and NIST CSF",
      "Built for real medical office clients of NodeLink Technologies",
      "Passed a full security audit with no leaked secrets",
      "Complete README and repo documentation",
    ],
  },
  {
    number: "04",
    title: "NodeLink SMB Security Posture Scanner",
    tagline: "Automated external threat surface analysis for small businesses",
    description:
      "A web-based security audit tool that scans a company domain for real external vulnerabilities: email authentication gaps (SPF/DKIM/DMARC), SSL/TLS misconfigurations, exposed ports, HTTP header weaknesses, and DNS hygiene issues. Calculates a weighted risk score and generates a branded PDF report — giving SMBs actionable security intelligence without hiring a consultant. Built as a lead-gen tool for NodeLink Technologies MSP prospects.",
    tech: ["Next.js", "TypeScript", "Node.js", "DNS Lookups", "PDF Generation", "REST API"],
    githubUrl: "https://github.com/lcolon231/nodelink-security-scanner",
    liveUrl: "https://nodelink-security-scanner.vercel.app/",
    featured: true,
    keyFeatures: [
      "Automated DNS security audits (SPF, DKIM, DMARC)",
      "SSL/TLS configuration and certificate validation",
      "Network port scanning and service identification",
      "Automated PDF report generation with risk scoring",
      "Lead-generation workflow for MSP services",
    ],
  },
  {
    number: "05",
    title: "HelpDeskPro",
    tagline: "Full-stack IT help desk ticketing system",
    description:
      "A full-stack IT help desk ticketing system with role-based access control, database seed scripts, and automated smoke tests — covering the complete ticket lifecycle from submission through resolution.",
    tech: ["FastAPI", "PostgreSQL", "React", "Vite"],
  },
  {
    number: "06",
    title: "Blockchain Audit Log for SMB Security Compliance",
    tagline: "Tamper-proof audit logging powered by smart contracts",
    description:
      "A blockchain-based audit logging system that gives small businesses an immutable, verifiable record of security-relevant events - login attempts, permission changes, configuration updates, and data access. Each event is hashed and written to an Ethereum smart contract, making the audit cryptographically tamper-evident even from privileged insiders. Designed to help SMBs meet compliance requirements (HIPAA, SOC 2) without the cost of enterprise SIEM platforms. Serves as the active prototype for my MSIT thesis.",
    tech: ["Solidity", "Hardhat", "Ethereum", "Alchemy"],
    githubUrl: "https://github.com/lcolon231/Nodelink-audit-log",
  },
  {
    number: "07",
    title: "AI Coding Agent CLI",
    tagline: "Command-line coding agent built on the Anthropic API",
    description:
      "A personal command-line coding agent built on the Anthropic API, featuring a tool-use loop that enables autonomous, multi-step implementation work across a repository.",
    tech: ["Python", "Anthropic API"],
  },
];

export type ExperienceEntry = {
  company: string;
  location?: string;
  role: string;
  badge: string;
  period: string;
  summary: string;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "NodeLink Technologies LLC",
    location: "Tampa, Florida (Remote)",
    role: "Founder & IT Consultant",
    badge: "Founder",
    period: "2026 — Present",
    summary:
      "Built NodeLink Technologies from zero — designing service offerings, building internal tooling, and establishing the technical and operational foundation of an MSP business targeting small businesses and medical offices in the Tampa Bay area.",
    bullets: [
      "Built an MSP business from zero: designed tiered-SLA service packages and onboarding workflows for SMB and medical-office clients",
      "Built platform infrastructure on Atera RMM and SuperOps PSA, configuring automation rules, alert thresholds, and remote access policies",
      "Deployed and managed endpoint protection, cloud backup (Acronis), and patch management across client environments",
      "Developed PowerShell and Python automation scripts to reduce manual IT support overhead and standardize maintenance",
      "Configured Microsoft 365 tenants (Exchange Online, Teams, SharePoint, conditional access, MFA policies)",
      "Designed and maintained Ubiquiti network infrastructure, including VLAN segmentation and multi-site firewall rules",
      "Researched HIPAA-as-a-Service bundle models and the Tampa EHR landscape to position NodeLink for healthcare clients",
    ],
  },
  {
    company: "United States Army",
    role: "Power Generation Equipment Repairer (91D)",
    badge: "Military",
    period: "2015 — 2023",
    summary:
      "Eight years of active-duty service maintaining mission-critical power-generation equipment in field and deployed environments, with supervisory and technical leadership responsibilities.",
    bullets: [
      "Performed field and sustainment-level maintenance and overhaul on tactical, utility, and precise power-generation sets, internal combustion engines, and associated equipment up through 200KW",
      "Repaired and overhauled starters, alternators, generators, fuel injectors, voltage regulators, switches, and control circuits",
      "Supervised lower-grade soldiers and provided technical guidance on servicing, troubleshooting, and repair procedures",
      "Maintained accountability and readiness of mission-critical equipment under strict documentation and safety standards in field and deployed environments",
    ],
  },
];

export const education = [
  {
    degree: "Master of Science in Information Technology",
    school: "University of West Florida",
    detail:
      "Expected Completion: 2026 · Thesis: blockchain-based audit log prototype for SMB security compliance (Design Science Research methodology)",
    status: "In Progress",
    courses: [
      "Cloud Computing",
      "Cybersecurity Fundamentals",
      "Network Security",
      "Database Management",
      "IT Project Management",
      "Systems Analysis",
      "Research Methods",
    ],
  },
  {
    degree: "Bachelor of Science in Information Technology",
    school: "NUC University — Puerto Rico",
    detail: "Minor in Software Analysis & Development",
    status: "Completed",
    courses: [
      "Software Development",
      "Systems Analysis",
      "Database Design",
      "Network Technology",
      "Web Development",
      "Computer Applications",
      "IT Project Management",
    ],
  },
];
