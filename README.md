# Abdul Rahman M — Portfolio

Interactive neo-brutalist portfolio for **Abdul Rahman M** (`AI Engineer & Full-Stack Developer`), built with React 19, TypeScript, Tailwind CSS v4, Framer Motion (`motion/react`), Howler.js, and an Express contact delivery backend.

## Features

- **Neo-Brutalist Editorial Design**: Sharp high-contrast layout (`#000000`, `#14213D`, `#FCA311`, `#E5E5E5`, `#FFFFFF`) with custom cursor interactions, torn-paper section transitions, and scroll progress tracking.
- **9-Language Support + RTL**: Instant switching across English, Tamil, Hindi, Spanish, French, German, Arabic (full RTL layout), Chinese, and Japanese with persisted language preference.
- **Featured Engineering Builds**: Category-filterable project cards with reading time estimates, hover lift/border transitions, and full architectural case study modals.
- **Skills, Live GitHub Activity & Credentials**: Interactive dual-row skills marquee, live GitHub contribution heatmap (`react-github-calendar`) with year filters, and a flickable credentials/patent deck with dossier inspection.
- **Physics & Tactile Audio**: Spring-based Framer Motion hover/press animations across buttons and links paired with a non-intrusive Howler.js haptic sound engine (with a persisted navbar mute toggle).
- **Direct Contact + Confetti**: Validated contact form routed through Express (`/api/contact` with Nodemailer Gmail SMTP or local fallback inbox) and celebratory `canvas-confetti` bursts on delivery.
- **One-Page Recruiter Print Resume**: Dedicated `@media print` resume layout formatted cleanly for single-page PDF export or printing.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, `motion/react`, `lucide-react`, `howler`, `canvas-confetti`, `react-github-calendar`
- **Backend**: Node.js, Express 5, `tsx`, `nodemailer`

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables (optional for email delivery)**

   Copy `.env.example` to `.env` and fill in your Gmail App Password if you want `/api/contact` to send live emails:

   ```bash
   cp .env.example .env
   ```

3. **Run in development (port 3000)**

   ```bash
   npm run dev
   ```

4. **Type-check, test, and build for production**

   ```bash
   npm run lint
   npm test
   npm run build
   npm start
   ```

## Environment Variables

See `.env.example`:

- `GMAIL_SMTP_APP_PASSWORD` — 16-character Google App Password for live SMTP email delivery
- `GMAIL_SMTP_USER` — Optional sender address override
- `CONTACT_TO_EMAIL` — Optional recipient address override

## Deploying to Vercel

This project includes Vercel Serverless Functions under `api/` (`/api/contact` and `/api/health`) and `vercel.json` so the contact form works in production on Vercel:

1. Push the repository to GitHub and import it into Vercel.
2. In Vercel **Project Settings → Environment Variables**, add `GMAIL_SMTP_APP_PASSWORD` (your 16-character Google App Password) and ensure **Production** (and Preview if desired) is checked.
3. **Redeploy** the latest deployment in Vercel (**Deployments → ⋯ → Redeploy**) — Vercel only injects newly added environment variables into new deployments.

## Contact

- **Email:** rahman14122004@gmail.com
- **GitHub:** [github.com/Ar141204](https://github.com/Ar141204)
- **LinkedIn:** [linkedin.com/in/rahman141204](https://linkedin.com/in/rahman141204)

## License

Licensed under the terms in `LICENSE`.
