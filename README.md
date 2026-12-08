# Luis Alberto Colón — Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed-Vercel-black?logo=vercel)](https://vercel.com)

My personal portfolio site — a modern, dark-mode, fully responsive showcase of projects, skills, and experience built with the latest web stack.

🔗 **Live site:** [https://luis-portfolio-three.vercel.app/](https://luis-portfolio-three.vercel.app/)

---

## About

I'm a software developer and IT professional with a Master's in Information Technology from the University of West Florida. I founded [NodeLink Technologies LLC](https://nodelinktechnologies.com), an MSP serving small businesses and medical offices in the Tampa Bay area.

This site is both a portfolio and a working example of how I build things: practical, well-structured, and shipped end-to-end.

---

## Features

- 🎨 Modern dark-mode design with purple accent and smooth scroll animations
- 📱 Fully responsive across mobile, tablet, and desktop
- ⚡ Static-generated for fast load times (~122 KB first load JS)
- 📬 Working contact form via Formspree
- 🔍 SEO-optimized with sitemap, robots.txt, and OpenGraph metadata
- ♿ Semantic HTML and keyboard-navigable
- 🧹 Single-file content management — edit everything from `lib/data.ts`

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + CSS variables |
| Icons | Lucide React |
| Forms | @formspree/react |
| Hosting | Vercel |
| CI/CD | Auto-deploy via GitHub integration |

---

## Featured Projects

### 🖥️ NodeLink Operations: RMM Endpoint Management Platform
A production remote monitoring and management platform for NodeLink Technologies, an MSP serving medical offices and small clinics. A cross-platform Go endpoint agent with mTLS/JWT authentication and Ed25519-signed command envelopes, plus a Next.js operator dashboard for monitoring, alerting, Windows patching, remote scripting, HIPAA audit evidence, and an embedded AI assistant.
**Stack:** Go, Next.js, React, TypeScript, Tailwind, mTLS, JWT, Ed25519
**Repo:** [lcolon231/rmm-agent](https://github.com/lcolon231/rmm-agent)

### 🛡️ MSIT Capstone: AI Agent Tool-Call Containment Monitor
My graduate capstone (CIS 6950, University of West Florida): a runtime monitor that contains what an AI agent can do with its tools. A YAML policy engine with schema validation, a sequence state machine that detects multi-step kill-chain patterns, tamper-evident audit logging, and an evaluation harness that runs scenario suites against local models through Ollama.
**Stack:** Python, LLM Agents, Ollama
**Repo:** [lcolon231/MSIT-Capstone](https://github.com/lcolon231/MSIT-Capstone)

### 📡 NIDS Dashboard: Raspberry Pi Network Intrusion Detection
A network intrusion detection system on a Raspberry Pi 5 running Suricata 7 and Zeek 8.2. A custom `zeek_to_nslkdd.py` transform turns live Zeek traffic into NSL-KDD feature vectors, scored by GaussianNB, Decision Tree, and K-Means models through a FastAPI `/score/live` endpoint and shown in a Next.js dashboard.
**Stack:** Python, FastAPI, Next.js, scikit-learn, Suricata, Zeek, Raspberry Pi
**Repo:** [lcolon231/nids-dashboard](https://github.com/lcolon231/nids-dashboard)

*(See the [Projects section](https://luis-portfolio-three.vercel.app/#projects) of the site for details.)*

---

## Getting Started Locally

```bash
# Clone
git clone https://github.com/lcolon231/luis-portfolio.git
cd luis-portfolio

# Install
npm install

# Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
luis-portfolio/
├── app/
│   ├── layout.tsx        # Root layout + SEO metadata
│   ├── page.tsx          # Page composition
│   ├── globals.css       # Styles + CSS variables
│   ├── sitemap.ts        # Auto-generated sitemap.xml
│   └── robots.ts         # Auto-generated robots.txt
│
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Experience.tsx
│   ├── Education.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
│
├── lib/
│   └── data.ts           # All site content
│
└── public/
    └── resume.pdf
```

---

## Customizing Content

Everything is in **`lib/data.ts`** — projects, skills, experience, education, and contact info. No hunting through components.

---

## Build & Deploy

```bash
# Production build (verify before pushing)
npm run build

# Start production server locally
npm run start
```

Connected to Vercel via GitHub — every push to `main` auto-deploys.

---

## Contact

- **Email:** [luis@nodelinktechnologies.com](mailto:luis@nodelinktechnologies.com)
- **LinkedIn:** [https://www.linkedin.com/in/luiscolon31/](https://www.linkedin.com/in/luiscolon31/)
- **Location:** Tampa, Florida

Open to junior software developer, cloud, and cybersecurity roles. Reach out via the form on the site or directly by email.

---

## License

Personal portfolio — feel free to use the structure as inspiration, but please don't copy content directly. ✌️
