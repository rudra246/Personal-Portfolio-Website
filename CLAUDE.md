@AGENTS.md

# Rudradeep Roy portfolio — project notes

- Source of facts and art direction: `Rudradeep_Portfolio_Starter/RUDRADEEP_PORTFOLIO_CLAUDE_CODE_BRIEF.md`. Never invent projects, dates, achievements or contact details.
- Project skills live in `.claude/skills/` — apply `portfolio-art-direction` for visuals, `portfolio-motion-interactions` for animation, `nextjs-portfolio-engineering` for structure, and `portfolio-accessibility-review` before calling work done.
- Release 1 = one scrolling homepage (`app/page.tsx` composes sections). Copy and facts live in `data/`; `null` values are hidden in the UI.
- Mascot images in `public/illustrations/mascot/` are crops of the character sheet with IP elements (One Piece / Ghibli stickers, straw hat, ship, Totoro, soot sprite) deliberately excluded. Keep it that way.
- The ID card must always use the real photo (`public/images/rudradeep-id-photo.webp`, cropped from `rudradeep-original-photo.webp`).
- Checks: `npm run lint` and `npm run build`.
