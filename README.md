# Rustembek Yeldos — Personal Portfolio

A modern, responsive, multilingual single-page portfolio website built with React, TypeScript, Vite, and Tailwind CSS.

## About

This is the personal portfolio of **Rustembek Yeldos**, a first-year programming student at KBTU (Kazakhstan). The site presents his education, internship experience, skills, learning projects, and future goals.

The site supports three languages — **English** (default), **Russian**, and **Kazakh** — with a visible language switcher in the navigation bar. All content lives in a single centralized translations file; no page markup is duplicated per language.

## Sections

1. Home / Hero
2. About Me
3. Education
4. Experience (TANSU LLP — Summer Intern)
5. Skills
6. Projects (Smart Campus Room Availability Checker, My Finance Tracker)
7. Future Goals
8. Contact
9. Footer with privacy statement

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- lucide-react (icons)

## Running Locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

## Other Scripts

```bash
npm run build      # production build
npm run preview    # preview the production build locally
npm run lint       # eslint
npm run typecheck  # TypeScript check
```

## Placeholders (to replace later)

The following links are intentional placeholders and must be replaced with real URLs:

- Project 1 (Smart Campus Room Availability Checker) GitHub repository URL — in `src/components/Projects.tsx`
- Project 2 (My Finance Tracker) GitHub repository URL — in `src/components/Projects.tsx`
- Personal GitHub profile URL — in `src/components/Contact.tsx`

No real repository URLs are claimed anywhere on the site; each GitHub link is marked as a temporary placeholder in the UI.

## Privacy

The site contains no forms, no data collection, no cookies, and no registration or login. No phone number, home address, or other sensitive personal information is displayed. A privacy statement is included in the footer in all three languages.

## Project Structure

```
src/
  i18n/
    translations.ts      # all content in EN / RU / KZ
    LanguageContext.tsx  # language state + persistence
  components/
    Navbar.tsx           # navigation + language switcher
    Hero.tsx
    AboutEducation.tsx
    Experience.tsx
    Skills.tsx
    Projects.tsx
    Goals.tsx
    Contact.tsx
    Footer.tsx
    Section.tsx          # shared section layout
  App.tsx
```
