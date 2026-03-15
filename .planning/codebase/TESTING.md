# Testing Patterns

**Analysis Date:** 2026-03-14

## Test Framework

**Status:** No testing framework configured

**Current State:**
- No test files found in the codebase (`.test.ts`, `.test.tsx`, `.spec.ts`, `.spec.tsx`)
- No testing dependencies listed in `package.json`:
  - No Jest, Vitest, Mocha, or Jasmine
  - No testing library for React
  - No assertion libraries configured
- No test configuration files (`jest.config.js`, `vitest.config.ts`, etc.)
- No test scripts in `package.json` (`test`, `test:watch`, `test:coverage`)

**Recommendation:**
For future test setup, consider:
- **Vitest** for unit/integration tests (modern, fast, TypeScript-native)
- **@testing-library/react** for component testing
- **@testing-library/user-event** for simulating user interactions

## Current Testing Approach

**Manual Testing:**
- No automated tests currently implemented
- Features are tested through browser-based manual testing
- Visual regression tested by manual inspection

## Test Structure (If Implemented)

**Expected Location Pattern:**
- Co-located next to source files: `src/app/components/__tests__/Header.test.tsx`
- Or separate directory: `src/__tests__/components/Header.test.tsx`

**Naming Convention:**
- Test files: `ComponentName.test.tsx` (paired with `ComponentName.tsx`)

## Components That Should Have Tests

**High Priority:**
- `Header` (`/d/dev/ltg-mobile/src/app/components/Header.tsx`): Mobile drawer state, navigation links, accessibility
- `ContactPage` (`/d/dev/ltg-mobile/src/app/contact/page.tsx`): Form validation, submission, error handling
- Validation functions: `formatPhone`, `isValidPhone`, `isValidEmail` (`/d/dev/ltg-mobile/src/app/contact/page.tsx`)

**Medium Priority:**
- `Footer` (`/d/dev/ltg-mobile/src/app/components/Footer.tsx`): Link rendering, external URLs
- `HomePage` (`/d/dev/ltg-mobile/src/app/page.tsx`): FAQ accordion state, service listing
- `FaqAccordion` (nested in `HomePage`): Accordion toggle state, accessibility

**Lower Priority:**
- `Logo` (`/d/dev/ltg-mobile/src/app/components/Logo.tsx`): Simple component, low logic
- `LocalBusinessJsonLd` (`/d/dev/ltg-mobile/src/app/components/LocalBusinessJsonLd.tsx`): JSON-LD rendering
- Layout components: Mostly structural

## Testing Patterns to Implement

**Unit Tests (Validation Functions):**

For utility functions like `formatPhone`, `isValidPhone`, `isValidEmail`:

```typescript
describe('formatPhone', () => {
  it('should format phone number correctly', () => {
    expect(formatPhone('5551234567')).toBe('(555) 123-4567');
  });

  it('should handle incomplete phone numbers', () => {
    expect(formatPhone('555')).toBe('(555');
  });

  it('should strip non-numeric characters', () => {
    expect(formatPhone('555-123-4567')).toBe('(555) 123-4567');
  });

  it('should limit to 10 digits', () => {
    expect(formatPhone('555123456789')).toBe('(555) 123-4567');
  });
});

describe('isValidPhone', () => {
  it('should validate correct phone format', () => {
    expect(isValidPhone('(555) 123-4567')).toBe(true);
  });

  it('should reject incomplete phone numbers', () => {
    expect(isValidPhone('(555) 123')).toBe(false);
  });

  it('should reject invalid formats', () => {
    expect(isValidPhone('5551234567')).toBe(false);
  });
});

describe('isValidEmail', () => {
  it('should validate correct email format', () => {
    expect(isValidEmail('test@example.com')).toBe(true);
  });

  it('should reject missing @ symbol', () => {
    expect(isValidEmail('testexample.com')).toBe(false);
  });

  it('should reject missing domain', () => {
    expect(isValidEmail('test@')).toBe(false);
  });
});
```

**Component Tests (Header):**

```typescript
describe('Header', () => {
  it('should render navigation links on desktop', () => {
    // Test that nav items render and are clickable
  });

  it('should show hamburger menu on mobile', () => {
    // Test menu button visibility at mobile viewport
  });

  it('should open drawer when hamburger clicked', () => {
    // Test drawer state changes
  });

  it('should close drawer when close button clicked', () => {
    // Test drawer closes
  });

  it('should close drawer when Escape key pressed', () => {
    // Test keyboard handling
  });

  it('should lock body scroll when drawer is open', () => {
    // Test overflow: hidden on body
  });

  it('should navigate to correct href when link clicked', () => {
    // Test Link component routing
  });
});
```

**Component Tests (ContactPage Form):**

```typescript
describe('ContactPage', () => {
  it('should display validation errors for empty fields', async () => {
    // Submit empty form, check error messages
  });

  it('should validate phone number format', async () => {
    // Enter invalid phone, check error
  });

  it('should validate email format', async () => {
    // Enter invalid email, check error
  });

  it('should format phone number as user types', async () => {
    // Type phone number, check formatting applied
  });

  it('should submit form with valid data', async () => {
    // Fill form with valid data, verify submission
  });

  it('should show success modal on submission', async () => {
    // Submit form, check success modal appears
  });

  it('should show error modal if EmailJS not configured', async () => {
    // Mock missing env vars, check error modal
  });

  it('should clear form after successful submission', async () => {
    // Submit, verify form fields reset
  });

  it('should lock body scroll when modal is open', () => {
    // Check overflow: hidden during modal display
  });
});
```

**Component Tests (HomePage FAQ):**

```typescript
describe('FaqAccordion', () => {
  it('should render all FAQ items', () => {
    // Check all questions display
  });

  it('should open first FAQ item by default', () => {
    // Check first item answer is visible
  });

  it('should toggle FAQ item when clicked', async () => {
    // Click question, verify answer toggles
  });

  it('should close previously open item when new item clicked', async () => {
    // Open item 1, then click item 2, verify item 1 closes
  });

  it('should set correct aria-expanded attribute', () => {
    // Check accessibility attributes
  });
});
```

## Test Data & Fixtures

**Form Test Data:**
```typescript
const validFormData = {
  fullName: 'John Smith',
  phone: '(555) 123-4567',
  email: 'john@example.com',
  subject: 'Tax Help',
  message: 'I need assistance with my taxes.',
};

const invalidFormData = {
  fullName: '',
  phone: '555123', // Invalid format
  email: 'notanemail',
  subject: '',
  message: '',
};
```

**Navigation Items:**
```typescript
const expectedNavItems = [
  { label: 'Home', href: '/' },
  { label: 'Contact', href: '/contact' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/#services' },
  { label: 'FAQ', href: '/#faq' },
];
```

## Mocking Patterns

**External Services:**
- Mock `emailjs.send()` for form submission tests
- Mock Next.js routing hooks (`usePathname`, `useRouter`)
- Mock Next.js Image component behavior

**Environment Variables:**
- Mock `process.env.NEXT_PUBLIC_*` variables in tests
- Test both configured and unconfigured states

**Example Mock:**
```typescript
jest.mock('@emailjs/browser', () => ({
  send: jest.fn().mockResolvedValue({ status: 200 }),
}));

// For error case:
emailjs.send.mockRejectedValueOnce(new Error('Network error'));
```

## What to Mock

- External API services (emailjs)
- Environment variables
- Next.js routing and navigation
- Next.js Image component

## What NOT to Mock

- Validation utility functions (test them directly)
- React hooks like `useState`, `useEffect` (test their effects)
- Internal component behavior (render and interact)
- Tailwind CSS classes (don't assert on them, use data-testid instead)

## Test Execution (When Implemented)

**Expected Commands:**
```bash
npm test              # Run all tests
npm run test:watch   # Watch mode for development
npm run test:coverage # Generate coverage report
```

## Coverage Targets

**Recommended Coverage:**
- Statements: 70%+
- Branches: 65%+
- Functions: 70%+
- Lines: 70%+

**Priority Areas for Coverage:**
1. Form validation logic (100%)
2. Component state management (90%)
3. Event handlers (85%)
4. Navigation/routing (80%)
5. UI rendering (70%)

## Missing Test Infrastructure

**Critical Gaps:**
- No unit tests for validation functions
- No component tests for interactive elements (Header drawer, FAQ accordion)
- No form submission testing
- No accessibility testing
- No E2E testing framework

**Quick Start (Vitest + React Testing Library):**
```bash
npm install -D vitest @testing-library/react @testing-library/user-event @testing-library/jest-dom
```

Create `vitest.config.ts`:
```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './vitest.setup.ts',
  },
});
```

---

*Testing analysis: 2026-03-14*
