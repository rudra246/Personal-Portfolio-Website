---
name: portfolio-motion-interactions
description: How to build motion on the portfolio with Motion for React — the hanging ID card (swing, tilt, flip), mascot reactions, reveals and menus — while respecting reduced motion and touch. Use when adding or changing any animation or interaction.
---

# Portfolio motion and interactions

Library: `motion` (import from `motion/react`). No GSAP, Lenis or Lottie in release 1. Check https://motion.dev/docs/react before using an API you have not verified.

## Hanging ID card (signature — get this right)
- Structure: lanyard SVG + card share one rotating parent whose `transform-origin` is the lanyard's top anchor, so the string never detaches.
- Idle: very slow, small pendulum (±1.5–2.5°) driven by a spring/keyframe, paused when off-screen.
- Pointer tilt (desktop, `(hover: hover) and (pointer: fine)` only): map pointer x/y to small rotateZ/rotateY via `useSpring`. Hover may slightly raise amplitude.
- Flip: a real `<button aria-pressed>` with an aria-label describing the action. Front/back faces use `backface-visibility: hidden` inside a `preserve-3d` container; the hidden face gets `aria-hidden="true"` and `inert`. Announce the state via a polite live region.
- Reduced motion: no idle swing, no tilt, flip becomes a quick crossfade.

## General rules
- One orchestrated hero intro, then quiet. Reveals: short (≤500ms), small distance, once.
- Animate transform and opacity only. No continuous high-frequency loops; pause ambient motion off-screen.
- Every interaction must also work by keyboard and tap. Nothing important hidden behind hover.
- Cursor effects: desktop fine-pointer only, never replace the native cursor, off for reduced motion.
- Navigation must work with JS animation disabled (plain anchor links).

## Checklist
- [ ] `useReducedMotion` (or CSS media query) respected
- [ ] Touch devices get no tilt/trail
- [ ] Card flips with Enter/Space and announces state
- [ ] No layout shift caused by animation
