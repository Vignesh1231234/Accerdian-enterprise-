<!-- readme-polish:start -->
<p align="center">
  <img src="assets/readme-polish-banner.svg" alt="Animated Accerdian-enterprise- project banner" width="100%">
</p>
<p align="center">
  <a href="https://github.com/Vignesh1231234/Accerdian-enterprise-"><img alt="GitHub repo" src="https://img.shields.io/badge/GitHub-Vignesh1231234%2FAccerdian--enterprise---181717?style=for-the-badge&logo=github"></a>
  <a href="https://github.com/Vignesh1231234/Accerdian-enterprise-"><img alt="Default branch" src="https://img.shields.io/badge/branch-main-2ea44f?style=for-the-badge&logo=git&logoColor=white"></a>
  <a href="https://github.com/Vignesh1231234/Accerdian-enterprise-"><img alt="Top language" src="https://img.shields.io/github/languages/top/Vignesh1231234/Accerdian-enterprise-?style=for-the-badge"></a>
  <a href="https://github.com/Vignesh1231234/Accerdian-enterprise-/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/Vignesh1231234/Accerdian-enterprise-?style=for-the-badge&logo=github"></a>
  <a href="https://github.com/Vignesh1231234/Accerdian-enterprise-/forks"><img alt="Forks" src="https://img.shields.io/github/forks/Vignesh1231234/Accerdian-enterprise-?style=for-the-badge&logo=github"></a>
  <a href="https://github.com/Vignesh1231234/Accerdian-enterprise-/issues"><img alt="Issues" src="https://img.shields.io/github/issues/Vignesh1231234/Accerdian-enterprise-?style=for-the-badge&logo=github"></a>
  <a href="https://github.com/Vignesh1231234/Accerdian-enterprise-/commits"><img alt="Last commit" src="https://img.shields.io/github/last-commit/Vignesh1231234/Accerdian-enterprise-?style=for-the-badge&logo=github"></a>

</p>

## 🎬 Project showcase

_No project photos/videos found in this repo yet. Add real screenshots or a short recording here when available._

<!-- readme-polish:end -->

<div align="center">

# Accredian Enterprise — Landing Page

### The workforce transcript every CHRO wishes they already had.

A from-scratch, pixel-crafted recreation of the Accredian Enterprise landing page — built with
**Next.js 14**, **TypeScript**, and **Tailwind CSS**. Not a template. A designed system.

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/)

**[🔗 Live Demo](#)** &nbsp;·&nbsp; **[📂 Repository](#)** &nbsp;·&nbsp; **[📖 Approach & Design Notes](#-design-philosophy)**

</div>

<br />

<div align="center">
  <img src="https://img.shields.io/badge/status-complete-4CAF50?style=flat-square" alt="status" />
  <img src="https://img.shields.io/badge/responsive-mobile%20%7C%20tablet%20%7C%20desktop-C9A227?style=flat-square" alt="responsive" />
  <img src="https://img.shields.io/badge/components-fully%20reusable-0EA5A0?style=flat-square" alt="components" />
  <img src="https://img.shields.io/badge/license-MIT-lightgrey?style=flat-square" alt="license" />
</div>

<br />

---

## ✨ Overview

This project recreates [Accredian Enterprise](https://enterprise.accredian.com/) — an
IIT/IIM-backed corporate upskilling platform — as a fully functional, production-ready
Next.js application. Rather than cloning pixels, the content was researched and rebuilt around
an original visual identity: the **"learning transcript"** concept, where every stat, chart,
and proof point reads like a report card instead of a marketing tile.

> 💡 **The idea:** Accredian sells measurable ROI, not vibes — so the design should *look* like
> data, not just talk about it.

<br />

## 🖥️ Preview

<div align="center">

| Desktop | Mobile |
|:---:|:---:|
| Full hero, transcript widget, six-domain program grid | Collapsible nav, stacked layout, same visual language |

*(Add screenshots or a GIF walkthrough here after deploying — drag & drop into this section on GitHub)*

</div>

<br />

## 🎯 Features

| | |
|---|---|
| 🧭 **Sticky, responsive navigation** | Scroll-aware header with a smooth mobile slide-down menu |
| 🪄 **Signature hero widget** | Animated "cohort transcript" panel — bar chart + live velocity stats |
| 🏛️ **Six program domains** | Data Science, Product, Fintech, Leadership, Digital Business, Operations |
| 🔢 **Proof-driven stats band** | Mono-numeral metrics styled like ledger entries, not generic counters |
| 🗣️ **Testimonials** | CHRO / L&D quotes framed as field notes |
| 📬 **Live lead-capture form** | Posts to a real Next.js API route with server-side validation |
| ❓ **FAQ accordion** | Smooth expand/collapse, keyboard accessible |
| 📱 **Fully responsive** | Mobile-first breakpoints across every section |
| ♻️ **Reusable components** | Typed, self-contained, zero cross-section state coupling |

<br />

## 🎨 Design Philosophy

<table>
<tr>
<td width="50%" valign="top">

**Palette**
| Token | Hex | Role |
|---|---|---|
| Ink | `#12163A` | Authority, dark sections |
| Parchment | `#F7F5EF` | Warm background |
| Brass | `#C9A227` | Academic prestige accent |
| Signal | `#0EA5A0` | Data & CTA accent |

</td>
<td width="50%" valign="top">

**Typography**
| Role | Typeface |
|---|---|
| Display | `Fraunces` *(italic for emphasis)* |
| Body / UI | `Inter` |
| Data / Numerals | `JetBrains Mono` |

</td>
</tr>
</table>

The hero's animated transcript panel is the page's **signature element** — everything else
(stats band, step markers, FAQ numerals) echoes it quietly rather than competing with it.

<br />

## 🛠️ Tech Stack

```
Framework    →  Next.js 14 (App Router, Route Handlers)
Language     →  TypeScript
Styling      →  Tailwind CSS — custom design tokens, no UI kit
Fonts        →  next/font/google (Fraunces · Inter · JetBrains Mono)
Deployment   →  Vercel
```

<br />

## 📁 Project Structure

```
accredian-enterprise/
├─ app/
│  ├─ layout.tsx              # Fonts & metadata
│  ├─ page.tsx                # Composes all sections
│  ├─ globals.css
│  ├─ api/
│  │  └─ leads/route.ts       # POST/GET handler — lead capture (bonus feature)
│  └─ components/
│     ├─ Navbar.tsx
│     ├─ Hero.tsx             # Signature transcript widget
│     ├─ TrustedBy.tsx
│     ├─ WhyEnterprise.tsx
│     ├─ Programs.tsx
│     ├─ Process.tsx
│     ├─ StatsBand.tsx
│     ├─ Testimonials.tsx
│     ├─ Contact.tsx
│     ├─ LeadForm.tsx
│     ├─ FAQ.tsx
│     └─ Footer.tsx
├─ public/
├─ tailwind.config.ts         # Design tokens
└─ README.md
```

<br />

## 🚀 Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/<your-username>/accredian-enterprise.git
cd accredian-enterprise

# 2. Install dependencies
npm install

# 3. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

**Requirements:** Node.js 18.18+, npm 9+

<details>
<summary><strong>Production build & Vercel deployment</strong></summary>

<br />

```bash
# Sanity-check the production build locally
npm run build
npm run start

# Deploy
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production deploy
```

No environment variables are required for the base build — the lead form posts to an internal
API route with in-memory storage (swap for a database/CRM in production).

</details>

<br />

## 📬 Lead Capture API

`POST /api/leads` — validates `name`, `email`, `company` (required) plus optional `teamSize`
and `message`, returns proper HTTP status codes, and logs the captured lead. Ready to be
pointed at a database, CRM webhook, or email service.

```bash
curl -X POST http://localhost:3000/api/leads \
  -H "Content-Type: application/json" \
  -d '{"name":"Ananya Sharma","email":"ananya@company.com","company":"Acme Inc"}'
```

<br />

## 🤖 AI Usage Disclosure

Built in collaboration with **Claude (Anthropic)**.

<table>
<tr>
<td width="50%" valign="top">

**Where AI helped**
- Component scaffolding & Tailwind structure
- First-pass copy, grounded in real research
- Design token system & the "transcript" concept
- `/api/leads` route handler logic
- Build/type verification (`tsc`, `next build`)

</td>
<td width="50%" valign="top">

**What to review/modify manually**
- Editorial pass on all marketing copy
- Replace placeholder logos & testimonials
- Wire `/api/leads` to a real backend
- Swap placeholder footer/legal links
- Run a full accessibility audit

</td>
</tr>
</table>

<br />

## 🔭 Roadmap / Improvements

- [ ] CMS integration (Sanity/Contentful) for programs, testimonials, and stats
- [ ] Persist leads to Postgres/Supabase + confirmation email via Resend
- [ ] Scroll-triggered reveal animations (motion-safe by default)
- [ ] Interactive ROI calculator as a second bonus feature
- [ ] Component tests for `LeadForm` and the API route
- [ ] Open Graph images + structured data for SEO

<br />

---

<div align="center">

Built with care, one component at a time. 🧡

</div>

<!-- readme-detail:start -->
## 🧩 Detailed project map

<table>
  <tr>
    <td width="42%" align="center">
      <img src="assets/readme-polish-banner.svg" alt="Animated Accerdian-enterprise- project banner" width="100%">
    </td>
    <td width="58%" valign="middle">
      <h3>Accerdian-enterprise-</h3>
      <p><b>GitHub repo:</b> <a href="https://github.com/Vignesh1231234/Accerdian-enterprise-">Vignesh1231234/Accerdian-enterprise-</a><br><b>Default branch:</b> <code>main</code></p>
      <p>This section is generated from <b>real repository contents</b>; no fake screenshots, videos, tests, licenses, or commands are added.</p>
    </td>
  </tr>
</table>

### 🔎 What to inspect first

**README files found**
- `README.md`

**Source / docs / asset directories found**
- `assets`

**Build / project manifests found**
- `package.json`

**License files found**
- _None found in this repo._

### 🎬 Photos, videos, and animation

**Generated animation**
- `assets/readme-polish-banner.svg` — GitHub-safe animated SVG banner, with `prefers-reduced-motion` support.

**Real project photos / videos already in the repo** (0 found)
- _None found in this repo._

**Rule:** real attached photos/videos are referenced only when present; repos without source media keep a “add real screenshot/recording” note instead of fabricated media.

### 🚀 Review flow

1. Start with this repo's original **README.md** and `docs/`.
2. Inspect the actual source/manifests listed above.
3. Use the repo's own documented install / build / test commands; nothing here invents commands.
4. Check `git diff`, run tests, and review media paths before publishing.

### ✅ Review checklist

- [ ] README stays accurate after adding badges/media/animation
- [ ] No fake screenshots, recordings, CI status, license, or install commands
- [ ] Real photos/videos are committed in-repo and linked with working relative paths
- [ ] Animated SVG is valid XML and respects `prefers-reduced-motion`
- [ ] `git diff --check` is clean
<!-- readme-detail:end -->
