# Rudradeep Roy — Portfolio

A single-page portfolio for Rudradeep Roy, UX / Product Designer: "The Creative Universe — A Designer's Adventure".

Built with Next.js (App Router), TypeScript, Tailwind CSS, Motion for React and Lucide.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Editing content

All copy and personal details live in `data/`:

| File | What it holds |
| --- | --- |
| `data/profile.ts` | Name, role, hero + About copy, tagline, **contact links** (set `email`, `linkedin`, `resumeUrl` to show them) |
| `data/experience.ts` | Internships and the GrowthSchool mentorship (add dates/responsibilities where marked `TODO`) |
| `data/skills.ts` | Skill groups |
| `data/side-quests.ts` | Hobbies scrapbook |
| `data/projects.ts` | Projects — empty for now, so the Work section shows its "coming soon" state |

Anything left as `null` is hidden, so the site never shows a broken link.
