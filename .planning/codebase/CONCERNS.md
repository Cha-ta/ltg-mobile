# Codebase Concerns

**Analysis Date:** 2026-03-14

## Missing Test Coverage

**No test files in codebase:**
- What's not tested: Entire application - all pages, components, form validation, email submission
- Files: `src/app/page.tsx`, `src/app/contact/page.tsx`, `src/app/about/page.tsx`, `src/app/components/`
- Risk: Form validation logic (`isValidPhone`, `isValidEmail`), contact form submission to EmailJS, phone number formatting (`formatPhone`), accordion state management in FAQ
- Priority: High - Contact form is critical user-facing feature with no validation tests

## Fragile Areas

**Contact Form (296 lines):**
- Files: `src/app/contact/page.tsx`
- Why fragile: Single component handles form state, validation, submission, error handling, and modal display. Many concerns mixed together. No separation between validation logic and UI rendering
- Safe modification: Extract validation functions to separate utility module, extract form state management to custom hook, break UI into smaller sub-components
- Test coverage: No tests for phone/email validation regex patterns, form submission flow, or error states

**Form Validation with Regex:**
- Files: `src/app/contact/page.tsx` (lines 23-30)
- Why fragile: Phone validation uses hardcoded regex `/^\(\d{3}\) \d{3}-\d{4}$/` that assumes specific formatting. Changes to `formatPhone` logic without updating regex will cause validation failures
- Safe modification: Validate after formatting is applied, or extract both into shared validation module with single source of truth
- Risk: User can format phone correctly but validation can fail silently if regex changes

**Placeholder/Incomplete Content:**
- Files: `src/app/about/page.tsx` (lines 37, 42)
- Issue: Two team members (Beatriz Salazar and Yngrid Castro) have placeholder text "Bio for this team member." instead of actual bios
- Impact: Reduces credibility and professionalism on About page. SEO impact if search engines see placeholder text
- Fix approach: Replace with actual team member bios before launch

## Tech Debt

**Hardcoded Content Throughout:**
- Files: `src/app/contact/page.tsx`, `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/components/Footer.tsx`, `src/app/components/LocalBusinessJsonLd.tsx`
- Issue: Business contact info (phone: "(209) 470-1134", email: "Lunasgroup1@gmail.com", address: "2087 Grand Canal Blvd Ste 10"), hours, services, and team member info are scattered throughout code
- Impact: Updating business information requires changes in 5+ files. High risk of inconsistency (different phone formats, address variations)
- Fix approach: Create configuration file (`config/business.ts` or `constants/business.ts`) with all business data, import everywhere

**EmailJS Configuration Not Validated at Build Time:**
- Files: `src/app/contact/page.tsx` (lines 63-77)
- Issue: EmailJS credentials (SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY) are only checked at form submission. No build-time validation
- Impact: Contact form will gracefully fail if env vars are missing, but user doesn't know until clicking submit. Confusing UX
- Fix approach: Add early warning in development with build-time validation, or use environment variable schema validation (e.g., `zod` with runtime checks at app initialization)

**Modal Implementation Not Reusable:**
- Files: `src/app/contact/page.tsx` (lines 244-263)
- Issue: Modal pattern is implemented inline with hardcoded styling. If another page needs a modal, this code will be duplicated
- Impact: Inconsistent modals across app, maintenance burden
- Fix approach: Extract to `src/app/components/Modal.tsx` with configurable title/body/actions

## Performance Bottlenecks

**Large Page Components:**
- Problem: `src/app/contact/page.tsx` is 296 lines, `src/app/page.tsx` is 216 lines, `src/app/about/page.tsx` is 198 lines
- Files: `src/app/contact/page.tsx`, `src/app/page.tsx`, `src/app/about/page.tsx`
- Cause: Multiple concerns (state management, validation, rendering) in single file. Inline data and functions mixed with JSX
- Improvement path: Extract FAQData, ServicesList, TeamMembers, ValidationFunctions to separate files/modules. Break pages into smaller components.

**Mobile Drawer State Management:**
- Problem: Mobile menu drawer state tied to pathname in Header component logic
- Files: `src/app/components/Header.tsx` (lines 12-14)
- Cause: Using `usePathname()` to control drawer open/close creates complexity and tight coupling
- Improvement path: Use simpler boolean state or consider useTransition for navigation. Current pattern is unintuitive.

## Known Bugs

**Mobile Menu Drawer State:**
- Symptoms: Drawer might not close properly on hash navigation (e.g., clicking "#services" link)
- Files: `src/app/components/Header.tsx` (lines 13-14, 75, 88)
- Trigger: Click mobile menu item with hash href (e.g., "/#services"), then observe drawer behavior
- Root cause: `openKey` state is set to `pathname`, but hash navigation doesn't change pathname. Drawer checks `openKey === pathname` to determine if open
- Workaround: Manually close drawer after hash navigation
- Impact: Minor - drawer can be closed with backdrop or close button, but UX is not ideal

## Security Considerations

**dangerouslySetInnerHTML Usage:**
- Risk: Using `dangerouslySetInnerHTML` for JSON-LD schema injection. While current usage is safe (using JSON.stringify on controlled object), this pattern can introduce XSS if data source changes
- Files: `src/app/components/LocalBusinessJsonLd.tsx` (line 46)
- Current mitigation: Data is hardcoded object, not from external source
- Recommendations: Keep JSON-LD generation as is (safe), but document this decision. If data becomes dynamic, migrate to `json-ld` package or Next.js built-in structured data support

**No Input Sanitization Beyond Validation:**
- Risk: Form inputs are sent directly to EmailJS without HTML escaping or sanitization
- Files: `src/app/contact/page.tsx` (lines 82-92)
- Current mitigation: Client-side validation only prevents some invalid input. EmailJS handles the submission
- Recommendations: Add sanitization for special characters before sending. Consider rate limiting on contact form to prevent spam

**Environment Variables Exposed in Client:**
- Risk: EmailJS public key is exposed (named `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`), which is intentional, but SERVICE_ID and TEMPLATE_ID are also public - verify this is acceptable with EmailJS docs
- Files: `src/app/contact/page.tsx` (lines 63-65)
- Current mitigation: Keys are "public" by design in EmailJS
- Recommendations: Verify these specific IDs don't expose sensitive business logic or allow abuse

## Scaling Limits

**No Database - All Content Hardcoded:**
- Current capacity: Single business location, static service list, hardcoded FAQ
- Files: All page files contain inline data structures
- Limit: Cannot easily add new services, team members, or locations without code changes
- Scaling path: Implement CMS (Contentful, Strapi) or database backend (PostgreSQL) with API routes for dynamic content management

**Static Site - No User Data Persistence:**
- Current capacity: Contact form submissions go to email only, no database record
- Files: `src/app/contact/page.tsx`
- Limit: No way to track submissions, follow up on leads, or analyze contact patterns
- Scaling path: Add backend service to log submissions to database, implement admin dashboard for viewing submissions

## Fragile Dependencies

**EmailJS Client Library:**
- Risk: Entire contact form functionality depends on external `@emailjs/browser` package (v4.4.1)
- Files: `src/app/contact/page.tsx` (line 4)
- Impact: If EmailJS service is down or package has breaking changes, contact form breaks silently (shows generic error modal)
- Migration plan: Consider backend API endpoint as intermediary to send emails server-side for better control and fallback options

**No Version Pinning Issues:**
- Risk: Package versions are flexible (e.g., `"next": "16.1.1"`, `"react": "19.2.3"`). Minor version updates could introduce breaking changes
- Files: `package.json`
- Impact: `npm install` on different dates might install different patch versions with subtle bugs
- Recommendation: Use package-lock.json in version control (already done) and review dependencies regularly

## Missing Error Boundaries

**No Error Boundary Component:**
- Problem: Application has no error boundary to catch React errors. A component crash will show browser error page instead of graceful fallback
- Files: Application-wide - no error boundary in `src/app/layout.tsx`
- Impact: User sees blank page if any component throws uncaught error
- Improvement path: Add error boundary component wrapping main content

## Test Coverage Gaps

**Contact Form Validation:**
- What's not tested: `formatPhone()` function, `isValidPhone()` regex, `isValidEmail()` regex, form submission with missing fields, form submission with valid data
- Files: `src/app/contact/page.tsx`
- Risk: Validation logic could silently fail. Regex could break with unicode characters or edge cases
- Priority: High

**Mobile Navigation:**
- What's not tested: Mobile drawer open/close, navigation during drawer open, hash navigation behavior
- Files: `src/app/components/Header.tsx`
- Risk: Mobile menu issues unreported by automated tests
- Priority: High

**FAQ Accordion:**
- What's not tested: Accordion toggle logic, keyboard navigation, multiple sections opening/closing
- Files: `src/app/page.tsx` (FaqAccordion component)
- Risk: Accessibility issues with keyboard navigation undetected
- Priority: Medium

**Image Optimization:**
- What's not tested: Image loading, alt text completeness, responsive image behavior
- Files: All pages with Image components
- Risk: Missing alt text impacts accessibility and SEO
- Priority: Medium

**LocalBusinessJsonLd:**
- What's not tested: JSON-LD structure validity, schema compliance, data accuracy
- Files: `src/app/components/LocalBusinessJsonLd.tsx`
- Risk: Invalid schema impacts SEO, search engines may not parse location data correctly
- Priority: Medium - can be validated with external tools

---

*Concerns audit: 2026-03-14*
