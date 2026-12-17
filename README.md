# Tanush Arunprasad — Next.js CS Portfolio

A **Carbon Dark** Ferrari-inspired (**baby blue & burnt orange**) portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, featuring:
- Default **Carbon Dark** theme with live **Ice Light** toggle
- 4 embedded, in-browser **Live Demo** sandboxes (`src/components/LiveDemo.tsx`):
  - **VolleyOps Hub** (`Web Dev`)
  - **BenchLoop** (`AI/ML Harnesses`)
  - **GuardRail CI** (`Testing & QA`)
  - **PulseTrace** (`Networking`)
- Working **⌘K Command Palette**, scroll progress bar, spotlight cards, Grid/List toggle, Toolbox tabs, and expandable Experience accordion
- Backend-ready **Contact API Route** (`src/app/api/contact/route.ts`)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build & Deploy (Vercel)

```bash
npm run build
npm start
```

Or push to GitHub and import directly into [Vercel](https://vercel.com) (`vercel.json` is included for zero-config deployment).

## Customize

All profile copy, contact details, projects, toolbox skills, and experience live in `src/data/portfolio.ts`.

## Contact Form (Formspree — Connected)

The contact form is wired directly to your Formspree endpoint (`https://formspree.io/f/xkjbzaov`) using **`@formspree/react`** (`useForm("xkjbzaov")` + `ValidationError`) inside `src/components/PortfolioClient.tsx`. No extra env vars or API route setup are required—submissions go straight to `tanusharunprasad@gmail.com`.
