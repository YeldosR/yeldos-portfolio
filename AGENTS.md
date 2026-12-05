# AGENTS.md

Instructions for AI coding assistants working on this project.

## Project Overview

Single-page multilingual portfolio website for Rustembek Yeldos, a second-year Information Systems student at KBTU (Kazakh-British Technical University). Built with React, TypeScript, Vite, and Tailwind CSS.

## Rules

### Content integrity (highest priority)

- Never invent professional experience, awards, certificates, achievements, deployed URLs, or repository links.
- The only real experience entry is: TANSU LLP, Summer Intern, 1 month, assisting with corporate website development using Microsoft SharePoint and SPFx. Do not upgrade this to independent development.
- Only these skills may be listed: Programming/Web — JavaScript, TypeScript, React, PHP, SQL; Mathematical/Analytical — Mathematical Analysis, Statistics and Probability, Linear Algebra. Do not add skills (including SharePoint/SPFx as standalone skills — they belong in the experience card only).
- Real GitHub links (verified by the site owner — do not change or invent others):
  - Personal profile: https://github.com/YeldosR
  - Smart Campus Room Availability Checker: https://github.com/YeldosR/Software-Engineering-
  - My Finance Tracker: https://github.com/YeldosR/Software-Engineering-sis-
- Never display: home address, phone number, passwords, private documents, or any sensitive personal information. Do not add registration, login, or data-collection forms.

### Multilingual content

- All user-facing text lives in `src/i18n/translations.ts` with three keys: `en`, `ru`, `kk`.
- Every content change must be translated into all three languages in the same commit. Never duplicate page markup per language — always extend the translation structure.
- Default language is English. Kazakh and Russian text uses UTF-8; preserve correct diacritics and Cyrillic characters.

### Design

- Dark theme (slate-950 background) with blue (blue-500/600) accent. Do not introduce purple/indigo themes.
- Minimal design: no heavy animation libraries, no decorative effects beyond subtle hover transitions.
- Keep the existing spacing, rounded cards (`rounded-xl`), and subtle borders (`border-slate-800`).

### Code conventions

- Components live in `src/components/`; translations in `src/i18n/`.
- Use the `@/` import alias (maps to `src/`).
- Use lucide-react for icons; import every icon used.
- Keep components small and single-purpose. Add new sections as new components registered in `src/App.tsx` and referenced in `Navbar.tsx` (`SECTION_IDS`) and `translations.ts` (`nav`).

### Accessibility

- Semantic HTML with a single `h1` (hero) and proper heading hierarchy.
- All interactive elements must be keyboard reachable with visible focus states (`focus-visible:outline-blue-*` classes).
- Maintain sufficient color contrast on the dark background.
- Respect `prefers-reduced-motion` (see `src/index.css`).

### Verification

Before finishing any change, run:

```bash
npm run typecheck
npm run lint
npm run build
```

Fix all failures before reporting completion.
