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
  slug?: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  keyFeatures?: string[];
  // Screenshot path under /public. Not rendered by the card yet.
  image?: string;
};

// Array order is display order.
export const projects: Project[] = [
  {
    number: "01",
    slug: "nodelink-operations",
    title: "NodeLink Operations: RMM Endpoint Management Platform",
    tagline: "Production remote monitoring and management platform for a healthcare-focused MSP",
    description:
      "A production remote monitoring and management (RMM) platform built for NodeLink Technologies, an MSP serving medical offices and small clinics. A cross-platform Go endpoint agent authenticates with mTLS and JWT and only executes Ed25519-signed command envelopes. A Next.js operator dashboard handles endpoint monitoring, alerting, Windows patch management, remote scripting, and HIPAA audit evidence, with an embedded AI assistant built in.",
    tech: ["Go", "Next.js", "React", "TypeScript", "Tailwind", "mTLS", "JWT", "Ed25519", "HIPAA"],
    githubUrl: "https://github.com/lcolon231/rmm-agent",
    featured: true,
    keyFeatures: [
      "Cross-platform endpoint agent written in Go",
      "mTLS/JWT authentication with Ed25519-signed command envelopes",
      "Next.js operator dashboard for monitoring, alerting, Windows patching, remote scripting, and HIPAA audit evidence",
      "Embedded AI assistant built into the operator dashboard",
      "Validated with a multi-day soak test and documented in an operational runbook",
    ],
    // TODO: add screenshot
    image: "/images/projects/nodelink-operations.png",
  },
  {
    number: "02",
    slug: "msit-capstone",
    title: "MSIT Capstone: AI Agent Tool-Call Containment Monitor",
    tagline: "Runtime monitor that contains what an AI agent can do with its tools",
    description:
      "My graduate capstone (CIS 6950, University of West Florida): a runtime monitor that sits between an AI agent and its tools. A YAML policy engine with schema validation decides what each tool call may do, a sequence state machine detects multi-step kill-chain patterns modeled on an RMM attack scenario, and every decision lands in a tamper-evident audit log. Ships with an agent loop, a web console, and an evaluation harness that runs scenario suites against locally hosted models through Ollama.",
    tech: ["Python", "AI Safety", "LLM Agents", "Policy Engine", "Ollama", "Security Monitoring"],
    githubUrl: "https://github.com/lcolon231/MSIT-Capstone",
    featured: true,
    keyFeatures: [
      "YAML policy engine with schema validation",
      "Sequence state machine that detects multi-step kill-chain patterns (modeled on an RMM attack scenario)",
      "Tamper-evident audit logging",
      "Agent loop and web console",
      "Evaluation harness (python -m src.eval.run) that runs scenario suites against local models via Ollama",
    ],
    // TODO: add screenshot
    image: "/images/projects/msit-capstone.png",
  },
  {
    number: "03",
    slug: "nids-dashboard",
    title: "NIDS Dashboard: Raspberry Pi Network Intrusion Detection",
    tagline: "Machine learning intrusion detection with a live Raspberry Pi sensor",
    description:
      "A network intrusion detection system that scores live traffic using GaussianNB, Decision Tree, and K-Means models trained on the NSL-KDD dataset, alongside a live Apriori association-rules pipeline. A Raspberry Pi 5 sensor running Suricata 7 and Zeek 8.2 (with hardened SSH) was deployed end-to-end, feeding real network traffic through a custom zeek_to_nslkdd.py transform to the FastAPI ML backend's /score/live endpoint, with results surfaced in a Next.js dashboard.",
    tech: ["Python", "FastAPI", "Next.js", "Suricata", "Zeek", "scikit-learn", "Raspberry Pi", "Network Security"],
    githubUrl: "https://github.com/lcolon231/nids-dashboard",
    featured: true,
    keyFeatures: [
      "Raspberry Pi 5 sensor running Suricata 7 and Zeek 8.2",
      "Custom zeek_to_nslkdd.py transform converts live Zeek traffic into NSL-KDD feature vectors",
      "GaussianNB, Decision Tree, and K-Means models trained on NSL-KDD score live traffic",
      "FastAPI backend with a /score/live endpoint and a Next.js frontend dashboard",
    ],
    // TODO: add screenshot
    image: "/images/projects/nids-dashboard.png",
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
    company: "Citi",
    role: "Development Programmer Analyst",
    badge: "Full-Time",
    period: "November 2026 — Present",
    summary:
      "Build and maintain the infrastructure, internal tools, and monitoring systems that support Citi's AI-driven software development lifecycle.",
    bullets: [
      "Develop and maintain infrastructure, tooling, and monitoring for an enterprise AI-driven SDLC program",
      "Plan, estimate, and build applications and model-supporting systems across analysis, design, construction, testing, and implementation",
      "Provide user and operational support for applications. Analyze complex issues and evaluate system and business processes against industry standards",
      "Recommend and implement security measures based on post-implementation analysis",
      "Help define operating standards and processes, consult with partner technology teams, and support compliance with firm policy and regulatory requirements",
    ],
  },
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
      "Completed December 2026 · Capstone (CIS 6950): AI agent tool-call containment monitor",
    status: "Completed",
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
    school: "Northbridge University (formerly National University College) — Puerto Rico",
    detail: "Minor in Software Development and Analysis",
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
