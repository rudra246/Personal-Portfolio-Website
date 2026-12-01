---
name: portfolio-accessibility-review
description: Accessibility and mobile-usability review checklist for the portfolio homepage. Use before calling any section or the whole homepage complete.
---

# Portfolio accessibility review

Run this against the rendered page, not just the source.

## Structure
- [ ] One `h1`; headings descend without skipping levels
- [ ] Landmarks: `header`, `nav` (labelled), `main`, `section` with headings, `footer`
- [ ] Skip-to-content link is first focusable element

## Keyboard
- [ ] Every control reachable by Tab in visual order, operable with Enter/Space
- [ ] Visible focus ring on every focusable element (ink/red, ≥2px, not removed)
- [ ] Mobile menu traps focus while open, closes on Escape, returns focus to toggle
- [ ] ID card flips by keyboard; only the visible face is exposed to screen readers

## Content
- [ ] Real photo alt: "Portrait of Rudradeep Roy wearing glasses"
- [ ] Decorative doodles/textures: `alt=""` or `aria-hidden="true"`
- [ ] Mascot images that carry meaning have short alt text
- [ ] Text contrast ≥ 4.5:1 (≥ 3:1 for large text). Check red `#E85B4A` on paper — use it for large text/shapes, not small body text
- [ ] Status never conveyed by colour alone

## Motion and input
- [ ] `prefers-reduced-motion` removes swing, tilt, trails and large movement
- [ ] Nothing requires hover; touch targets ≥ 44px
- [ ] Animation never hides content or blocks navigation

## Mobile
- [ ] No horizontal scroll at 320–375px
- [ ] Hero recomposed (not just shrunk); ID card doesn't cover the headline or CTAs
- [ ] Body text ≥ 16px, comfortable line length
