# External Integrations

**Analysis Date:** 2026-03-14

## APIs & External Services

**Email Service:**
- EmailJS - Email delivery for contact form submissions
  - SDK/Client: `@emailjs/browser` 4.4.1
  - Usage: `src/app/contact/page.tsx` (lines 4, 79-94)
  - Auth: `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` (env var)
  - Template: Uses `NEXT_PUBLIC_EMAILJS_SERVICE_ID` and `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
  - Form data sent includes: `from_name`, `from_email`, `reply_to`, `subject`, `message`, `phone`

**Social Media Links:**
- Instagram - Brand presence via `https://www.instagram.com/lunastaxgroup/`
  - Referenced in: `src/app/components/Footer.tsx` (line 9)
  - Referenced in: `src/app/components/LocalBusinessJsonLd.tsx` (line 33)

- Yelp - Business reviews at custom URL
  - URL: `https://www.yelp.com/biz/lunas-group-stockton?osq=Lunas+Tax+Group&override_cta=Ask+for+information`
  - Referenced in: `src/app/components/Footer.tsx` (line 7)
  - Referenced in: `src/app/components/LocalBusinessJsonLd.tsx` (line 34)

**Maps & Location:**
- Google Maps API - Embedded location search integration
  - Usage: Contact page (line 31 in `src/app/contact/page.tsx`)
  - Maps footer link (line 12-13 in `src/app/components/Footer.tsx`)
  - Maps reviews link (line 75 in `src/app/components/Footer.tsx`)
  - Query parameter: Encoded business name "Lunas Tax Group"

## Data Storage

**Databases:**
- Not used - Purely static marketing website with no persistent data layer

**File Storage:**
- Local filesystem only - Static assets in `src/assets/` directory
  - Images: PNG and JPG formats
  - Used for: Office photos, team photos, branding

**Caching:**
- Vercel default caching - ISR (Incremental Static Regeneration) available via Next.js
- No explicit Redis or caching service configured

## Authentication & Identity

**Auth Provider:**
- None - Public website with no user authentication
- Contact form is anonymous (no login required)

## Monitoring & Observability

**Analytics:**
- Vercel Analytics - Web performance and usage metrics
  - Package: `@vercel/analytics` 1.6.1
  - Usage: `src/app/layout.tsx` (line 2, 34)
  - Imported as: `import { Analytics } from "@vercel/analytics/next"`
  - Component: `<Analytics />` in root layout

**Error Tracking:**
- Not explicitly integrated - Vercel platform provides default error reporting

**Logs:**
- Vercel platform logs - Standard Next.js server logs to Vercel dashboard
- No third-party logging service (Sentry, LogRocket, etc.)

## CI/CD & Deployment

**Hosting:**
- Vercel (assumed from vercel.json and analytics integration)

**CI Pipeline:**
- Vercel auto-deploy from git
- Configuration: `vercel.json`

**Build Configuration:**
- `next.config.ts` - Next.js build settings
- `tsconfig.json` - TypeScript compilation
- `eslint.config.mjs` - Code quality checks

## Environment Configuration

**Required env vars (for email functionality):**
- `NEXT_PUBLIC_EMAILJS_SERVICE_ID` - EmailJS service identifier
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` - EmailJS email template
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` - EmailJS public API key

**Note:** These are prefixed with `NEXT_PUBLIC_` meaning they're exposed to the browser (safe for public keys)

**Secrets location:**
- `.env.local` - Local development file (not committed to git)
- Vercel Environment Variables dashboard - For production/deployment

## Webhooks & Callbacks

**Incoming:**
- None - No webhook endpoints implemented

**Outgoing:**
- None - No outgoing webhook integrations

## Schema.org & SEO

**Structured Data:**
- LocalBusiness schema implemented
  - File: `src/app/components/LocalBusinessJsonLd.tsx`
  - Type: AccountingService
  - Includes: Name, address, phone, email, hours, geo coordinates, social profiles
  - Rendered in: `src/app/layout.tsx` via `<LocalBusinessJsonLd />` component

**Metadata:**
- Next.js Metadata API - Static SEO metadata
  - File: `src/app/layout.tsx`
  - Canonical URL: `https://lunastaxgroup.com`
  - Meta description: Tax preparation and accounting services in Stockton, CA

---

*Integration audit: 2026-03-14*
