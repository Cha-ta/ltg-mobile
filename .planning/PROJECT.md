# Luna's Tax Group — Website Improvements

## What This Is

A local tax business website (lunastaxgroup.com) built with Next.js, deployed on Vercel. The site is functional with home, about, and contact pages. This project focuses on incremental feature additions to improve trust and user experience.

## Core Value

Build credibility with potential clients by showcasing real customer reviews prominently on the site.

## Requirements

### Validated

- ✓ Home page with hero, services grid, FAQ accordion — existing
- ✓ About page with company history, team, value propositions — existing
- ✓ Contact page with validated form and EmailJS integration — existing
- ✓ Mobile-responsive layout with drawer navigation — existing
- ✓ SEO metadata and JSON-LD structured data — existing
- ✓ Vercel deployment with analytics — existing

### Active

- [ ] Auto-scrolling testimonial/reviews carousel section between FAQ and footer on home page
- [ ] Display 5 static review images (Review1.png–Review5.png) in horizontal carousel
- [ ] Carousel auto-scrolls at a set pace, looping continuously

### Out of Scope

- Design overhaul — potential future work, not now
- Google Reviews API integration — overkill for 5 static reviews
- Text-based testimonials — using authentic screenshot images instead
- New pages or routes — working within existing page structure

## Context

- Brownfield project — site is live and working
- Next.js 16 with App Router, React 19, Tailwind CSS 4, TypeScript
- Review images already exist in `src/assets/` (Review1.png through Review5.png)
- Home page structure: Hero → Services → FAQ → Footer
- New section goes between FAQ and Footer on the home page
- Purple brand color (#6B2A92), utility-first Tailwind styling

## Constraints

- **Tech stack**: Must use existing Next.js/React/Tailwind stack
- **Placement**: Reviews section between FAQ accordion and footer
- **Content**: Use existing Review1-5.png images only
- **Style**: Match existing site design language (purple accents, clean layout)

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Static images over API | Simplest path, authentic screenshots, no API costs | — Pending |
| Auto-scroll carousel | Builds trust passively as users browse | — Pending |
| Between FAQ and footer | Natural flow — services → FAQ → social proof → contact | — Pending |

---
*Last updated: 2026-03-15 after initialization*
