# Project memory

## Product intent & audience

- Single-page personal developer portfolio for Rustembek Yeldos, second-year Information Systems student at KBTU (Kazakhstan).
- Main title: "Information Systems Student | Aspiring Frontend Developer".
- Audience: recruiters, mentors, peers; multilingual (EN default, RU, KZ) — likely local Kazakhstan employers.
- Career interests: frontend/web development, data analytics, cloud technologies, exploring programming areas — as interests only, never as professional titles.
- Honesty is a core constraint: no invented experience, awards, certificates, graduation years, grades, proficiency levels, or repo URLs.

## Brand personality & voice

- Professional, clean, modest — "aspiring developer" positioning, not overclaiming.
- Short, factual copy; avoids marketing fluff and exaggerated claims.

## Visual design & UX direction

- Dark background with blue accent; minimal, modern, production-worthy but not flashy.
- Rounded cards, subtle borders, consistent spacing, clear typography.
- Single-page with smooth-scroll anchor navigation; sticky top navbar with mobile menu.
- Language switcher (EN/RU/KZ) in the navbar; chosen language persisted (e.g. localStorage).
- Hero shows initials placeholder ("RY") instead of a photo; "View Projects" + "Contact Me" CTAs.
- Education rendered as two cards (university + school); skills as two side-by-side groups; projects/experience as clean cards.
- Responsive across desktop/tablet/mobile; no horizontal scrolling.
- Accessibility: semantic HTML, heading hierarchy, keyboard-friendly controls, visible focus states, contrast-aware colors, descriptive labels/alt text.
- Avoid: excessive animations, decorative effects, complicated layouts, unnecessary design changes.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind CSS; icons via lucide-react; `@/` path alias for imports (see `.bolt/prompt`).
- Content/translations centralized in one translations file; all UI content fully covered in EN/RU/KZ with natural translations; proper names and tech names preserved.
- Sections: Hero, About, Education, Experience, Skills, Projects, Future Goals, Contact, Footer + privacy statement.
- Education: KBTU Bachelor's in Information Systems (2nd year) + Gymnasium No. 1 named after Kaltay Mukhamedzhanov, Kyzylorda.
- Experience: TANSU LLP summer internship, 1 month, assisted (not owned) corporate site work with SharePoint/SPFx.
- Skills, two groups: Programming/Web (JavaScript, TypeScript, React, PHP, SQL); Mathematical/Analytical (Mathematical Analysis, Statistics and Probability, Linear Algebra).
- Projects — real repo links now live, opened with `target="_blank"` + `rel="noopener noreferrer"`:
  - Smart Campus Room Availability Checker: https://github.com/YeldosR/Software-Engineering-
  - My Finance Tracker: https://github.com/YeldosR/Software-Engineering-sis-
- Repo URLs stored as shared constants in translations file; all placeholder labels ("temporary link", "Placeholders" section) removed from code and all three languages.
- Contact: GitHub profile (https://github.com/YeldosR), mailto email (el_rustembek@kbtu.kz). Phone number deliberately omitted.
- `.gitignore` extended with `.env.local` / `.env.*.local`; existing rules (node_modules, dist, dist-ssr, logs, editor files) kept.
- README and AGENTS.md reflect current data (2nd year, Information Systems, real links); honesty, trilingual, design/accessibility, and verification rules preserved.
- Verified this turn: `npm run typecheck` passed; `npm run lint` — 0 errors, 1 pre-existing harmless language-context warning; `npm run build` passed.

## Open questions & assumptions

- Photo: currently initials placeholder; may be replaced by a real photo later.
- Language persistence and mobile menu behavior assumed working; untested against real users.
- Language-context lint warning persists; deemed harmless.