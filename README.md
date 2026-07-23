# Arfat Hossain Portfolio

Production portfolio for Arfat Hossain, built with Next.js App Router, TypeScript, Tailwind CSS, and a server-side Resend contact form.

Live domain: [https://arfathossain.dev](https://arfathossain.dev)

## Overview

This repository contains a personal engineering portfolio focused on:

- Professional experience and evidence-backed recognition
- Selected software engineering projects and case studies
- Skills, education, resume access, and contact flow
- SEO, social sharing metadata, sitemap, robots rules, and structured data
- Vercel-ready deployment with server-side email delivery

The site is intentionally content-driven and lightweight. Avoid adding unnecessary libraries, visual redesigns, or speculative professional claims.

## Tech Stack

- Next.js `15.5.21`
- React `18.3.1`
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Resend email API through a Next.js route handler
- pnpm

## Project Structure

```text
src/
  app/
    api/contact/route.ts       Contact form API route
    projects/[slug]/page.tsx   Project detail pages
    layout.tsx                 Root metadata and layout
    page.tsx                   Homepage
    robots.ts                  Robots metadata route
    sitemap.ts                 Sitemap metadata route
  components/
    animations/                Motion helpers
    layout/                    Navbar and footer
    projects/                  Project card UI
    sections/                  Homepage sections
    ui/                        Shared UI primitives
  data/                        Portfolio content data
  hooks/                       Shared client hooks
  lib/                         Utilities
  types/                       Shared TypeScript types
public/
  documents/                   Public redacted evidence documents
  icons/                       Local SVG organization logos
  resume/                      Public resume PDF
```

## Prerequisites

- Node.js 20 or newer
- pnpm

This project uses pnpm. Do not mix package managers unless intentionally migrating the project.

## Local Setup

```bash
pnpm install
pnpm dev
```

The dev server normally starts at:

```text
http://localhost:3000
```

If port `3000` is already in use, Next.js will choose the next available port.

## Environment Variables

Create `.env.local` from `.env.example`.

```bash
RESEND_API_KEY=re_replace_with_your_resend_api_key
CONTACT_FROM_EMAIL="Arfat Hossain Portfolio <contact@mail.arfathossain.dev>"
CONTACT_TO_EMAIL=replace_with_recipient_email
```

Variable purpose:

- `RESEND_API_KEY`: Server-only Resend API key.
- `CONTACT_FROM_EMAIL`: Verified sender identity on the Resend domain.
- `CONTACT_TO_EMAIL`: Recipient address for portfolio contact submissions.

Never commit real secrets. `.env.local` is ignored by Git.

## Available Scripts

```bash
pnpm dev
```

Starts the local development server.

```bash
pnpm lint
```

Runs ESLint with zero warnings allowed.

```bash
pnpm typecheck
```

Runs TypeScript without emitting files.

```bash
pnpm build
```

Creates a production build.

```bash
pnpm start
```

Starts the production server after a successful build.

## Security Notes

- Resend is used only from `src/app/api/contact/route.ts`.
- `RESEND_API_KEY` must never be exposed to client components.
- User-provided contact-form input is validated server-side.
- HTML email content escapes user input before inclusion.
- The contact form includes a honeypot field.
- The current rate limiter is in-memory and best-effort only. On Vercel serverless functions, cold starts and parallel instances do not share this state.
- Public evidence documents should remain redacted and privacy-safe.
- Public pages must not expose a street address or private phone number.

## Contact Form Behavior

Expected behavior:

- Invalid submissions return `400`.
- Honeypot submissions return a generic successful `200`.
- Rate-limited submissions return `429`.
- Provider delivery failures return a generic error without leaking internal details.
- Failed frontend submissions preserve the submitted values.
- Successful submissions reset the form.

## SEO and Metadata

The production domain is:

```text
https://arfathossain.dev
```

The app includes:

- Root metadata
- Canonical URLs
- Open Graph metadata
- Twitter/X card metadata
- Generated Open Graph image
- Generated favicon/app icon
- `robots.ts`
- `sitemap.ts`
- Minimal `Person` and `WebSite` structured data

Do not replace production metadata with localhost, preview deployment URLs, or old portfolio domains.

## Deployment

Recommended host: Vercel.

Before deployment:

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm build
pnpm audit --prod
```

Vercel environment variables:

- `RESEND_API_KEY`
- `CONTACT_FROM_EMAIL`
- `CONTACT_TO_EMAIL`

Deployment checklist:

- Production build succeeds.
- `pnpm audit --prod` reports no known production vulnerabilities.
- Domain points to `arfathossain.dev`.
- `www` to apex redirect is intentional.
- Resend domain is verified.
- Contact form sends to the configured recipient.
- Resume opens from `/resume/Resume_ArfatHossain.pdf`.
- No localhost or preview URLs appear in metadata.

## Content Maintenance

Portfolio content is stored in `src/data`.

When editing content:

- Use `Arfat Hossain` consistently.
- Preserve Patricius IT as the employer.
- Preserve PETRONAS Digital as the client assignment.
- Preserve the PETRONAS role as Senior Software Engineer.
- Preserve Market Bangla progression as Full Stack Developer to CTO and Co-founder.
- Preserve PETRONAS Focused Recognition as team recognition.
- Do not invent employers, projects, metrics, certifications, technologies, links, or achievements.
- Keep public documents redacted.

## Resume

The public resume file is:

```text
public/resume/Resume_ArfatHossain.pdf
```

If the resume content changes, export a new PDF from the source document and replace this file. Do not reconstruct the resume from extracted PDF text.

## Troubleshooting

### Next.js workspace root warning

Next.js may warn if a parent directory contains an unrelated lockfile. Do not set `outputFileTracingRoot` only to silence the warning; in this project it caused a production build chunk-resolution failure. Prefer removing or moving unrelated parent lockfiles outside the portfolio workspace when possible.

### Browser extension hydration warning

Some browser extensions inject attributes into `<body>` before React hydrates. The root body uses `suppressHydrationWarning` to avoid false-positive hydration overlays for extension-added attributes.

### pnpm ignored build scripts

`pnpm-workspace.yaml` explicitly allows build scripts for the native dependencies used by the dependency graph:

```yaml
allowBuilds:
  sharp: true
  unrs-resolver: true
```

## License

This is a private personal portfolio project. All portfolio content, documents, and branding belong to Arfat Hossain unless otherwise noted.
