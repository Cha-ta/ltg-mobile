# Technology Stack

**Analysis Date:** 2026-03-14

## Languages

**Primary:**
- TypeScript 5 - All source code (components, pages, configuration)
- JSX/TSX - React components throughout the application

**Secondary:**
- JavaScript - Configuration files (eslint.config.mjs, postcss.config.mjs)

## Runtime

**Environment:**
- Node.js 23.3.0 (verified in environment)

**Package Manager:**
- npm 11.11.1
- Lockfile: `package-lock.json` (present, v3)

## Frameworks

**Core:**
- Next.js 16.1.1 - Full-stack React framework with App Router
- React 19.2.3 - UI components and state management
- React DOM 19.2.3 - React rendering to DOM

**UI/Styling:**
- Tailwind CSS 4 - Utility-first CSS framework
- PostCSS 4 - CSS processing with `@tailwindcss/postcss` plugin

**Icons:**
- lucide-react 0.562.0 - Icon library (CheckCircle2, Moon, Menu, X, Instagram, Mail, Phone, MapPinned, Clock)

## Key Dependencies

**Critical:**
- @emailjs/browser 4.4.1 - Email service integration for contact form submissions
- @vercel/analytics 1.6.1 - Web analytics tracking on Vercel platform

**Type Definitions:**
- @types/node 20 - Node.js type definitions
- @types/react 19 - React type definitions
- @types/react-dom 19 - React DOM type definitions

**Linting:**
- eslint 9 - JavaScript/TypeScript linting
- eslint-config-next 16.1.1 - Next.js ESLint configuration with web vitals
- @tailwindcss/postcss 4 - Tailwind CSS PostCSS plugin

## Configuration

**TypeScript:**
- Target: ES2017
- Module: esnext
- JSX: react-jsx
- Path aliases: `@/*` → `./src/*`
- Strict mode enabled
- Config file: `tsconfig.json`

**Next.js:**
- Trailing slash: disabled
- Config file: `next.config.ts`

**Tailwind CSS:**
- Config integrated via PostCSS plugin
- Config file: `postcss.config.mjs`

**ESLint:**
- Includes Next.js core web vitals
- Includes TypeScript support
- Config file: `eslint.config.mjs`

**Environment:**
- `.env.local` file exists for local development secrets
- Environment variables for EmailJS integration:
  - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
  - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
  - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`

## Build & Development

**Dev Server:**
- `npm run dev` - Next.js development server (hot reload)
- Runs on `http://localhost:3000`

**Production Build:**
- `npm run build` - Compile TypeScript and optimize
- `npm run start` - Production server

**Linting:**
- `npm run lint` - ESLint validation

## Deployment

**Hosting:**
- Vercel (evidenced by vercel.json configuration and @vercel/analytics)

**Vercel Configuration:**
- File: `vercel.json`
- Features:
  - 301 redirect from `www.lunastaxgroup.com` to non-www domain
  - noindex header for `.ico` files (search engine exclusion)

## Platform Requirements

**Development:**
- Node.js 23.3.0 or compatible
- npm 11.11.1 or npm 7+
- TypeScript knowledge required
- React/Next.js understanding

**Production:**
- Vercel platform deployment target
- Automatic builds from git commits
- Static and dynamic page rendering supported

---

*Stack analysis: 2026-03-14*
