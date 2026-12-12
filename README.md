<a href="https://vanrcg.tech">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.svg" />
    <img alt="// vanrcg — Mark Ivan B. Arciga — IT Systems and Automation Builder" src="./assets/hero-dark.svg" width="100%" />
  </picture>
</a>

<br />

BSIT student pairing Computer Systems Servicing expertise with LLM-accelerated development to build custom apps, Rust CLI/TUI tooling, web platforms, and Python automation — seeking an **IT Support / Systems Engineering Internship**.

[![Portfolio](https://img.shields.io/badge/Portfolio-vanrcg.tech-0F172A?style=flat-square&logo=vercel&logoColor=white)](https://vanrcg.tech)
[![mOrph](https://img.shields.io/badge/mOrph-morph.vanrcg.tech-27272A?style=flat-square&logo=vercel&logoColor=white)](https://morph.vanrcg.tech)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Mark_Ivan_Arciga-0F172A?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mark-ivan-arciga-0243ab431/)
[![Email](https://img.shields.io/badge/Email-markyvan24%40gmail.com-27272A?style=flat-square&logo=gmail&logoColor=white)](mailto:markyvan24@gmail.com)
![Base](https://img.shields.io/badge/Albay,_PH-UTC%2B8-18181B?style=flat-square)

> **Focus:** Rust CLI/TUI systems tooling, Windows telemetry & automation, Turborepo monorepos, PostgreSQL schemas, POS terminals, and ephemeral serverless utilities — paired with spec-first multi-agent workflows.

---

## 01 // Production Systems

### `01` · [Headless Core](https://github.com/vanrcg/headless-core) — `FLAGSHIP ENGINE`

<a href="https://github.com/vanrcg/headless-core">
  <img alt="Headless Core — Unified Retail, Point-of-Sale & Commerce Platform" src="./assets/projects/headless-core.svg" width="100%" />
</a>

White-label retail & store management monorepo unifying hardware POS stations, cash drawer shift auditing, real-time inventory, regional logistics, and multi-channel commerce under 4-tier RBAC.  
`TypeScript 5.7` · `Turborepo` · `Next.js 15` · `Prisma 6` · `PostgreSQL` · `Tailwind CSS v4` · `Docker`

<br />

### `02` · [E-Kiosk & Store Management](https://kjestore-storefront-61c436d1e635.herokuapp.com/) — `BUILT ON HEADLESS CORE`

<a href="https://kjestore-storefront-61c436d1e635.herokuapp.com/">
  <img alt="King James Enterprises — Retail, POS & Store Management Platform" src="./assets/projects/kje-store.svg" width="100%" />
</a>

Production self-service kiosk and retail operations platform for King James Enterprises with real-time stock depletion, Philippine statutory tax engine (`BIR`, `RA 9994`, `RA 10754`), and PayMongo v1 webhooks.  
`Headless Core` · `TypeScript` · `React` · `Next.js` · `Node.js` · `PostgreSQL` · `PayMongo API` · `Heroku`

<br />

### `03` · [mOrph](https://morph.vanrcg.tech) — `EPHEMERAL UTILITY`

<a href="https://morph.vanrcg.tech">
  <img alt="mOrph — Drop files. Pick a format. Gone in 5 minutes." src="./assets/projects/morph.svg" width="100%" />
</a>

Zero-auth, privacy-first file conversion instrument (`morph.vanrcg.tech`) pairing a Next.js 15 frontend with a Python FastAPI conversion engine, Cloudflare R2 storage, and Upstash QStash 05:00 TTL erasure.  
`Next.js 15` · `TypeScript 5.8` · `FastAPI` · `Python` · `Cloudflare R2` · `Upstash QStash` · `Tailwind CSS v4` · `Vercel`

<br />

### `04` · [agyOrbit](https://github.com/vanrcg/Orbit) — `CLI & TUI CONTROL DECK · v1.1.0`

<a href="https://github.com/vanrcg/Orbit">
  <img alt="agyOrbit — Terminal-first CLI & TUI control deck for Antigravity" src="./assets/projects/agyorbit.svg" width="100%" />
</a>

Terminal-first Rust CLI & `ratatui` TUI control deck for Antigravity featuring a horizontal Git branch visualizer, Braille live agent activity graph, `.toml` parameter modules, non-destructive `~/.gemini` sync/rollback, and Windows release installer.  
`Rust` · `ratatui` · `crossterm` · `clap` · `Slint` · `PowerShell` · `Git`

<br />

### `05` · [apOgee](https://github.com/vanrcg/apOgee) — `TELEMETRY VISUALIZER · v1.0.0`

<a href="https://github.com/vanrcg/apOgee">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/projects/apogee-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/projects/apogee-light.svg" />
    <img alt="// apOgee — Live telemetry & forensic visualizer for AGY agents" src="./assets/projects/apogee-dark.svg" width="100%" />
  </picture>
</a>

Native Windows forensic telemetry visualizer for Google Antigravity (`agy`) agents with an Obsidian-style physics constellation, diff/payload inspector, token & latency profiling, and always-on-top HUD pill.  
`Rust` · `Tauri` · `TypeScript` · `React` · `Vite`

<br />

<details>
<summary><strong>Architecture Deep-Dives</strong> — click to inspect module boundaries & engineering highlights</summary>

<br />

- **`01` Headless Core (`FLAGSHIP ENGINE` · [Source](https://github.com/vanrcg/headless-core))**
  - **Monorepo Isolation**: Turborepo isolating `apps/storefront`, `apps/admin`, `packages/database`, and `packages/config`.
  - **Hardware POS & Ledger**: Shift open/close auditing, cash drawer accountability, atomic stock transactions, and BIR VAT financial reports.
  - **Security & Provisioning**: Deterministic 4-tier RBAC, rate-limiting security engine, and Docker Compose provisioning.

- **`02` E-Kiosk & Store Management (`LIVE` → [Storefront Demo](https://kjestore-storefront-61c436d1e635.herokuapp.com/))**
  - **Engine Lineage**: Built directly on Headless Core with custom self-service kiosk UX and real-time retail inventory sync.
  - **Statutory Tax Compliance**: Automated Philippine VAT & statutory discount computation (`BIR`, Senior `RA 9994`, PWD `RA 10754`).
  - **Settlement**: Live PayMongo v1 webhook reconciliation deployed on Heroku.

- **`03` mOrph (`LIVE` → [morph.vanrcg.tech](https://morph.vanrcg.tech) · [Source](https://github.com/vanrcg/morph))**
  - **Hybrid Runtime**: Next.js 15 frontend paired with Python FastAPI (`Pillow`, `fpdf2`, `img2pdf`, `python-docx`) converting images, Markdown, HTML, CSV, JSON, and DOCX.
  - **Ephemeral Privacy**: Immediate source-file purge on completion with Upstash QStash enforcing a strict `05:00` TTL self-destruct countdown.
  - **Batch Pipeline**: Up to 10 files (`25 MB` each) bundled into ZIP archives on Cloudflare R2 with per-visitor rate limiting.

- **`04` agyOrbit (`CLI & TUI CONTROL DECK · v1.1.0` · [Source](https://github.com/vanrcg/Orbit))**
  - **Workspace Architecture**: Shared `agyorbit-core` library powering the primary `agyorbit` CLI/`ratatui` TUI and optional `agyorbit-ui` Slint desktop companion.
  - **Horizontal Git Branch Visualizer (`agyorbit git`)**: Left-to-right topological swimlane DAG via `git` CLI with ref/worktree pills, live `/` filtering, and a split commit-diff inspector.
  - **Safe Rules Sync**: Managed-block writes (`<!-- agyorbit:start/end -->`) with automatic backups, 1-command rollback, and PowerShell Windows installer (`%LOCALAPPDATA%\agyOrbit` + User `PATH`).

- **`05` apOgee (`TELEMETRY VISUALIZER · v1.0.0` · [Source](https://github.com/vanrcg/apOgee))**
  - **Live Transcript Tailing**: Streams `~/.gemini/*/brain/**/transcript.jsonl` in real time across Antigravity CLI, IDE, and App sessions.
  - **Forensic Inspection**: Force-directed multi-session DAG, inline diff & raw tool payload viewer, and frameless always-on-top HUD pill.

</details>

---

## 02 // Stack & Tooling

**Systems & Full-Stack**  
![Rust](https://img.shields.io/badge/Rust-0F172A?style=flat-square&logo=rust&logoColor=white)
![ratatui](https://img.shields.io/badge/ratatui_TUI-0F172A?style=flat-square&logo=rust&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-0F172A?style=flat-square&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js_15-0F172A?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-0F172A?style=flat-square&logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-0F172A?style=flat-square&logo=tailwindcss&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0F172A?style=flat-square&logo=fastapi&logoColor=white)
![Python](https://img.shields.io/badge/Python-0F172A?style=flat-square&logo=python&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-0F172A?style=flat-square&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma_6-0F172A?style=flat-square&logo=prisma&logoColor=white)

**Infrastructure & Automation**  
![PowerShell](https://img.shields.io/badge/PowerShell-27272A?style=flat-square&logo=powershell&logoColor=white)
![Git](https://img.shields.io/badge/Git-27272A?style=flat-square&logo=git&logoColor=white)
![Turborepo](https://img.shields.io/badge/Turborepo-27272A?style=flat-square&logo=turborepo&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-27272A?style=flat-square&logo=docker&logoColor=white)
![Cloudflare R2](https://img.shields.io/badge/Cloudflare_R2-27272A?style=flat-square&logo=cloudflare&logoColor=white)
![Upstash QStash](https://img.shields.io/badge/Upstash_QStash-27272A?style=flat-square&logo=upstash&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-27272A?style=flat-square&logo=vercel&logoColor=white)
![MCP](https://img.shields.io/badge/Agentic_Workflows_·_MCP-27272A?style=flat-square)

> **Workflow:** Spec-first alignment, multi-agent code & review pipelines, strict Swiss-Mono UI discipline, and zero-bloat YAGNI engineering.

---

## 03 // GitHub Activity

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/activity-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/activity-light.svg" />
  <img alt="vanrcg GitHub contribution telemetry" src="./assets/activity-dark.svg" width="100%" />
</picture>

<br />

<a href="https://vanrcg.tech">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/footer-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/footer-light.svg" />
    <img alt="// vanrcg · Mark Ivan B. Arciga · 2026 · vanrcg.tech" src="./assets/footer-dark.svg" width="100%" />
  </picture>
</a>
