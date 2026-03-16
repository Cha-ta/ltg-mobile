---
phase: quick-2
plan: 01
type: execute
wave: 1
depends_on: []
files_modified:
  - src/app/components/ReviewsCarousel.tsx
autonomous: true
requirements: [QUICK-2]
must_haves:
  truths:
    - "Carousel scrolls through all 5 review images before looping"
    - "Loop is seamless with no visible jump or teleport"
    - "Animation speed is reasonable (25-30s full cycle)"
  artifacts:
    - path: "src/app/components/ReviewsCarousel.tsx"
      provides: "Infinite scroll carousel with correct track width"
      contains: "w-max"
  key_links:
    - from: "track div width (w-max)"
      to: "translateX(-50%)"
      via: "CSS percentage resolves against element's own width"
      pattern: "w-max.*translateX\\(-50%\\)"
---

<objective>
Fix the reviews carousel infinite scroll so it scrolls through all 5 images before looping.

Purpose: The carousel currently teleports back to start too early because translateX(-50%) resolves against the viewport-width flex container instead of the total track width. Adding w-max makes the track div's width equal the sum of all children, so -50% correctly equals 5 images.

Also fix animation duration from 5s (too fast) to 25s (reasonable pace).

Output: Working seamless infinite carousel in ReviewsCarousel.tsx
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
  <name>Task 1: Fix carousel track width and animation speed</name>
  <files>src/app/components/ReviewsCarousel.tsx</files>
  <action>
In src/app/components/ReviewsCarousel.tsx, make two changes:

1. On line 32, the track div className is `"flex gap-4"`. Change it to `"flex gap-4 w-max"`. This adds `width: max-content` so the div's width equals the total width of all 10 image children instead of collapsing to the parent's viewport width. This makes `translateX(-50%)` correctly scroll exactly half the track (5 images worth).

2. On line 33, change the animation duration from `5s` to `25s`. The 5s value is far too fast for 10 images — 25s gives a comfortable reading pace.

No other changes needed. The keyframe animation and image duplication logic are already correct.
  </action>
  <verify>
    <automated>cd D:/dev/ltg-mobile && npx next build 2>&1 | tail -5</automated>
  </verify>
  <done>Track div has w-max class, animation runs at 25s, build succeeds. Carousel visually scrolls through all 5 unique images before seamlessly looping.</done>
</task>

</tasks>

<verification>
- Build passes with no errors
- ReviewsCarousel.tsx track div has className containing "w-max"
- Animation duration is 25s
</verification>

<success_criteria>
Carousel scrolls smoothly through all 5 review images before looping back seamlessly. No visible jump or teleport. Animation pace is comfortable for reading.
</success_criteria>

<output>
After completion, create `.planning/quick/2-fix-carousel-infinite-scroll-loop-images/2-SUMMARY.md`
</output>
