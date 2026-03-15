# Coding Conventions

**Analysis Date:** 2026-03-14

## Naming Patterns

**Files:**
- Page components: `page.tsx` (Next.js App Router convention)
- Layout components: `layout.tsx` (Next.js App Router convention)
- Component files: PascalCase with `.tsx` extension (e.g., `Header.tsx`, `Footer.tsx`, `Logo.tsx`)
- Assets: camelCase with hyphenated words in some cases (e.g., `outsideOffice.png`, `whatSetsUsApart.png`)

**Functions:**
- Component functions: PascalCase (e.g., `HomePage`, `Header`, `Footer`, `FaqAccordion`)
- Utility functions: camelCase (e.g., `formatPhone`, `isValidPhone`, `isValidEmail`)
- Handler functions: prefixed with `on` followed by camelCase (e.g., `onSubmit`, `onChange`, `onClick`)
- Inline utility functions: camelCase, defined within components when scope is limited

**Variables:**
- State variables: camelCase (e.g., `form`, `submitting`, `modal`, `openIndex`)
- Constants: camelCase for exported constants, UPPER_SNAKE_CASE for environment config (e.g., `SERVICE_ID`, `TEMPLATE_ID`, `PUBLIC_KEY`)
- Object keys: camelCase (e.g., `fullName`, `phone`, `email`, `subject`, `message`)
- Type/interface names: PascalCase (e.g., `FormState`, `Service`, `Faq`, `NavItem`, `LogoProps`, `TeamMember`, `ValueProp`)

**Types:**
- TypeScript interfaces and types: PascalCase
- Generic type parameters: Single capital letter or descriptive PascalCase (e.g., `<T>`, `<P extends React.ReactNode>`)
- Inline type definitions: Used for component props and local data structures (e.g., `type Service = { title: string; body: string }`)

## Code Style

**Formatting:**
- No explicit formatter configured (no .prettierrc file present)
- Code exhibits consistent formatting with:
  - 2-space indentation
  - Trailing commas in multiline objects and arrays
  - 80-100 character line length in most cases
  - Double quotes for strings
  - Semicolons at end of statements

**Linting:**
- ESLint configuration: `eslint.config.mjs` with Next.js-specific plugins
- Uses `eslint-config-next/core-web-vitals` for web vitals rules
- Uses `eslint-config-next/typescript` for TypeScript support
- Config file: `/d/dev/ltg-mobile/eslint.config.mjs`
- Ignores: `.next/**`, `out/**`, `build/**`, `next-env.d.ts`
- Run command: `npm run lint` (via `eslint` in package.json)

## Import Organization

**Order:**
1. Next.js framework imports (`import type { Metadata } from "next"`)
2. React hooks imports (`import { useEffect, useState } from "react"`)
3. Next.js built-in components (`import Image from "next/image"`, `import Link from "next/link"`)
4. Third-party UI libraries (`import { Menu, X } from "lucide-react"`)
5. Next.js routing (`import { usePathname } from "next/navigation"`)
6. Local component imports with `@/` alias (`import Header from "@/app/components/Header"`)
7. Local asset imports (`import outsideOffice from "@/assets/outsideOffice.png"`)
8. Blank line before component definition

**Path Aliases:**
- Configured in `tsconfig.json`: `@/*` maps to `./src/*`
- Used consistently throughout codebase: `@/app/components/Header`, `@/assets/logo.png`

## Error Handling

**Patterns:**
- Try-catch blocks for async operations (e.g., `emailjs.send()` in contact form)
- Finally blocks to cleanup state regardless of success/failure (`finally: { setSubmitting(false) }`)
- Conditional validation before submission (build error object, check if empty)
- User-facing modal dialogs for error/success feedback
- No detailed error logging to console observed

**Validation:**
- Validate form fields before submission and build error object
- Use regex patterns for format validation (`isValidPhone`, `isValidEmail`)
- Display inline error messages below affected form fields

## Logging

**Framework:** Console not used; no explicit logging library detected

**Patterns:**
- No visible logging infrastructure in production code
- Errors handled via user-facing modal dialogs
- Form state and validation errors tracked in component state

## Comments

**When to Comment:**
- Sparse comment usage observed
- Comments appear for:
  - Section explanations (e.g., `/* Hero */`, `/* Desktop nav */`)
  - Complex logic explanations (e.g., auto-scroll on hash, EmailJS not configured)
  - Configuration notes (e.g., "Support both {{from_name}} and {{name}} in the EmailJS template")

**JSDoc/TSDoc:**
- Not used in this codebase
- Function signatures documented through TypeScript types instead

## Function Design

**Size:**
- Small utility functions (2-5 lines): `formatPhone`, `isValidPhone`, `isValidEmail`
- Medium component functions (30-100 lines): `Header`, `Footer`, `Logo`
- Larger page components (150-300 lines): `ContactPage`, `AboutPage`
- Local sub-components defined within parent component when used only once (e.g., `FaqAccordion` in `HomePage`, `Field` in `ContactPage`)

**Parameters:**
- Component parameters: Destructured at function signature with defaults where applicable
- Function parameters: Typed with TypeScript
- Object/array parameters destructured when accessing multiple properties

**Return Values:**
- React components return JSX elements
- Utility functions return primitive values or formatted strings
- Event handlers return `void` (setState or preventDefault)
- No early returns observed; linear control flow preferred

## Module Design

**Exports:**
- All components exported as default exports (`export default function ComponentName()`)
- No named exports observed in component files
- Constants exported as regular named exports (when needed)

**Barrel Files:**
- Not used in this codebase (no index.ts files aggregating exports)

---

*Convention analysis: 2026-03-14*
