---
phase: quick
plan: 1
type: execute
wave: 1
depends_on: []
files_modified:
  - src/app/components/ReviewsCarousel.tsx
autonomous: true
requirements: [fix-carousel-image-sizing]
must_haves:
  truths:
    - "Review screenshot text is legible at both mobile and desktop sizes"
    - "Carousel still scrolls seamlessly with infinite loop"
  artifacts:
    - path: "src/app/components/ReviewsCarousel.tsx"
      provides: "Carousel with larger review images"
  key_links: []
---

<objective>
Fix review carousel image sizing so review screenshots are large enough for text to be legible.

Purpose: The review images are wide/short PNGs (~650-680px x 130-200px) currently rendered at w-[200px] md:w-[280px], which shrinks them too much for the text to be readable.
Output: Updated ReviewsCarousel.tsx with larger image widths.
</objective>

<execution_context>
@C:/Users/danie/.claude/get-shit-done/workflows/execute-plan.md
@C:/Users/danie/.claude/get-shit-done/templates/summary.md
</execution_context>

<context>
@src/app/components/ReviewsCarousel.tsx
</context>

<tasks>

<task type="auto">
  <name>Task 1: Increase carousel image rendered width</name>
  <files>src/app/components/ReviewsCarousel.tsx</files>
  <action>
In ReviewsCarousel.tsx, update the Image component sizing:

1. Change the Tailwind width classes from `w-[200px] md:w-[280px]` to `w-[340px] md:w-[480px]`. This renders the wide/short review screenshots at roughly 50-75% of their native width, keeping text legible.

2. Update the Next.js Image `width` prop from `280` to `480` to match the max rendered size (this controls the srcset generation).

3. Keep `height={280}` and `h-auto` as-is — the aspect ratio is preserved by h-auto so height will auto-calculate.

4. Verify the animation speed still feels right at the larger size. The current `30s` duration may need bumping to `40s` or `45s` since images are wider and the strip is longer. Use judgment — the scroll should feel calm, not rushed.
  </action>
  <verify>
    <automated>cd D:/dev/ltg-mobile && npx next lint 2>&1 | tail -5 && npx tsc --noEmit 2>&1 | tail -5</automated>
  </verify>
  <done>Review images render at w-[340px] on mobile and w-[480px] on md+ screens. No lint or type errors. Text in review screenshots is legible.</done>
</task>

<task type="checkpoint:human-verify" gate="blocking">
  <what-built>Increased review carousel image sizes from 200/280px to 340/480px so review text is legible</what-built>
  <how-to-verify>
    1. Run `npm run dev` and open http://localhost:3000
    2. Scroll to the reviews carousel section (between FAQ and footer)
    3. Verify review screenshot text is now readable at desktop width
    4. Resize browser to mobile width — confirm images are still readable and don't overflow
    5. Confirm carousel still scrolls smoothly with seamless infinite loop
    6. Check scroll speed feels natural (not too fast given larger images)
  </how-to-verify>
  <resume-signal>Type "approved" or describe issues (e.g., "still too small", "too fast", "overflow on mobile")</resume-signal>
</task>

</tasks>

<verification>
- `npx next lint` passes
- `npx tsc --noEmit` passes
- Visual: review text is legible at both mobile and desktop
- Carousel infinite scroll still seamless
</verification>

<success_criteria>
Review screenshot images are large enough that text content is easily readable on both mobile and desktop viewports, while the carousel continues to scroll smoothly.
</success_criteria>

<output>
After completion, create `.planning/quick/1-fix-carousel-image-sizing/1-SUMMARY.md`
</output>
