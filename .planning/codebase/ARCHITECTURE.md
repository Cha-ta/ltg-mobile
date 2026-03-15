# Architecture

**Analysis Date:** 2026-03-14

## Pattern Overview

**Overall:** Next.js App Router with Static and Dynamic Content Layers

**Key Characteristics:**
- Server-rendered root layout with client-side interactive components
- File-system based routing (App Router)
- Separation of presentational pages from reusable components
- Email integration layer for form submissions
- Static image assets with Next.js Image optimization

## Layers

**Presentation Layer:**
- Purpose: Render pages and manage UI state
- Location: `src/app/` (pages) and `src/app/components/` (reusable UI)
- Contains: Page components (`.tsx`), layout components, interactive forms
- Depends on: React hooks, external icon library (lucide-react), Next.js utilities
- Used by: Browser client directly

**Component Layer:**
- Purpose: Reusable UI elements shared across pages
- Location: `src/app/components/`
- Contains: `Header.tsx`, `Footer.tsx`, `Logo.tsx`, `LocalBusinessJsonLd.tsx`
- Depends on: Next.js Link/Image, React utilities
- Used by: `layout.tsx`, individual pages

**Integration Layer:**
- Purpose: Handle external service communication
- Location: Embedded in `src/app/contact/page.tsx`
- Contains: EmailJS client for form submission
- Depends on: `@emailjs/browser` package, environment variables
- Used by: Contact form page

**SEO & Metadata Layer:**
- Purpose: Provide structured data and metadata
- Location: `src/app/layout.tsx` (root metadata), `src/app/contact/layout.tsx` (page-specific), `src/app/about/page.tsx` (page-specific), `src/app/components/LocalBusinessJsonLd.tsx` (JSON-LD schema)
- Contains: Metadata exports, JSON-LD structured data
- Depends on: Next.js Metadata API
- Used by: Next.js build system and search engines

**Asset Layer:**
- Purpose: Store static images and branding
- Location: `src/assets/` (source images), `public/` (favicons, robots.txt)
- Contains: PNG/JPG images, icons
- Depends on: Next.js Image component for optimization
- Used by: All pages and components

## Data Flow

**Page Load Flow:**

1. Browser requests route (e.g., `/contact`)
2. Next.js App Router resolves to `src/app/contact/page.tsx`
3. `layout.tsx` wraps content with Header, Footer, LocalBusinessJsonLd
4. Page component renders with server-side metadata + client-side interactivity
5. Client-side hooks (useState, useEffect) initialize interactive features

**Form Submission Flow (Contact Page):**

1. User fills form in `src/app/contact/page.tsx`
2. Form state managed via useState (fullName, phone, email, subject, message)
3. On submit: Client-side validation runs (phone format, email format)
4. Valid form triggers emailjs.send() with EmailJS service credentials
5. EmailJS API sends email via configured template
6. Modal displays success/error response
7. Form resets on success

**Navigation Flow:**

1. User interacts with Header menu on `src/app/components/Header.tsx`
2. Mobile: Drawer state managed via setOpenKey (pathname-based toggle)
3. Desktop: Direct Next.js Link navigation
4. Escape key closes mobile drawer
5. Body scroll locked/unlocked when drawer opens/closes

**State Management:**

- **Local component state:** useState for UI toggles (modal, form state, mobile drawer)
- **Router state:** usePathname for tracking current page
- **No global state:** All state is component-local (no Redux, Context API, or similar)
- **Memoization:** useMemo used to avoid recreating arrays of objects (services, FAQs, team members) on every render

## Key Abstractions

**FormState Type:**
- Purpose: Defines contact form shape
- Location: `src/app/contact/page.tsx` (lines 7-13)
- Pattern: Type definition for contact form fields (fullName, phone, email, subject, message)

**Service Type:**
- Purpose: Defines service offering structure
- Location: `src/app/page.tsx` (line 14)
- Pattern: Tuple of title and body text

**TeamMember Type:**
- Purpose: Defines team member card structure
- Location: `src/app/about/page.tsx` (line 18)
- Pattern: Tuple of image (StaticImageData), name, and bio

**ValueProp Type:**
- Purpose: Defines value proposition card structure
- Location: `src/app/about/page.tsx` (line 19)
- Pattern: Tuple of image, title, and description body

**NavItem Type:**
- Purpose: Defines navigation menu item
- Location: `src/app/components/Header.tsx` (line 9)
- Pattern: Label and href path

**Helper Functions:**
- `formatPhone()`: `src/app/contact/page.tsx` (lines 15-21) - Formats input to (XXX) XXX-XXXX
- `isValidPhone()`: `src/app/contact/page.tsx` (lines 23-25) - Validates phone format
- `isValidEmail()`: `src/app/contact/page.tsx` (lines 27-30) - Simple regex email validation
- `FaqAccordion()`: `src/app/page.tsx` (lines 181-216) - Reusable accordion component

## Entry Points

**Root Entry:**
- Location: `src/app/layout.tsx`
- Triggers: Every page request
- Responsibilities: Render HTML structure, include Header/Footer, inject analytics, set root metadata

**Home Page:**
- Location: `src/app/page.tsx`
- Triggers: GET `/`
- Responsibilities: Hero section, services grid, FAQ accordion, office image

**About Page:**
- Location: `src/app/about/page.tsx`
- Triggers: GET `/about`
- Responsibilities: Company history, team member cards, value propositions

**Contact Page:**
- Location: `src/app/contact/page.tsx`
- Triggers: GET `/contact`
- Responsibilities: Contact form with validation, business info sidebar, modal feedback

## Error Handling

**Strategy:** Conditional rendering and user feedback via modals

**Patterns:**

- **Form Validation:** Client-side validation runs before submission; errors stored in `errors` state object keyed by field name. Each field displays error below input if present.
- **EmailJS Failure:** Catch block in contact form sets modal with error message. User sees "Something went wrong" modal and can retry.
- **Missing EmailJS Config:** If env vars not set, modal displays helpful message explaining what's missing.
- **Missing Data:** Graceful fallbacks (useMemo with empty arrays, default values in form state).

## Cross-Cutting Concerns

**Logging:** No centralized logging framework. Console methods used minimally (not observed in current code).

**Validation:**
- Phone number: `formatPhone()` + `isValidPhone()` pattern
- Email: `isValidEmail()` regex pattern
- Required fields: Simple `.trim()` checks

**Authentication:** Not applicable—public-facing website with no auth mechanism.

**Analytics:**
- Vercel Analytics integrated in `src/app/layout.tsx` via `<Analytics />` component
- No custom event tracking observed

**Styling:**
- Tailwind CSS for all styling (utility-first)
- No CSS modules or inline styles
- Color scheme: Purple primary (`#6B2A92`), neutral grays, white backgrounds

**Mobile Responsiveness:**
- Responsive classes throughout (md: breakpoint for tablet/desktop)
- Mobile drawer navigation in Header
- Responsive grid layouts (grid-cols-1 md:grid-cols-2 md:grid-cols-3 patterns)

**SEO:**
- Metadata export pattern for all pages
- JSON-LD structured data for local business schema
- Canonical URLs in metadata
- robots.txt in public directory
- sitemap.xml in public directory

---

*Architecture analysis: 2026-03-14*
