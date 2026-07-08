# Ankit Singh Chandrawat — Developer Portfolio

A production-ready personal portfolio built with **React, TypeScript, Tailwind CSS v4, and Framer Motion**. Content is real, pulled and rewritten from the resume, LinkedIn profile, minor project report, and certificates provided — not placeholder text.

## Design direction

- **Palette**: deep charcoal-navy background (`#0a0d13`) with a terminal-amber accent (`#f5a623`) and a cyan "signal" color (`#4fd1c5`) for secondary emphasis — evokes a backend/terminal aesthetic rather than a generic AI-portfolio look. A warm light theme is included and toggled via the sun/moon icon (persisted to `localStorage`).
- **Type**: Space Grotesk (display/headings), Inter (body), JetBrains Mono (code, labels, timestamps).
- **Signature element**: the hero's animated terminal that "deploys" the stack — ties directly to the fact that this is a backend/DevOps-leaning profile, instead of a generic particle background.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4 (via `@tailwindcss/postcss`)
- Framer Motion for scroll reveals and micro-interactions
- lucide-react for iconography (GitHub/LinkedIn use small inline SVGs — lucide-react no longer ships brand icons)

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # type-check + production build to /dist
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  assets/                 profile photo + certificate images
  components/
    layout/               Navbar, Footer
    sections/             Hero, About, Skills, Experience, Projects, Certificates, Education, Contact
    ui/                    Reveal (scroll animation), SectionHeading, Terminal, BrandIcons
  data/
    content.ts             ALL editable content lives here — profile, skills, experience, projects, certificates, education
  hooks/
    useTheme.ts             dark/light theme toggle logic
  index.css                 design tokens (CSS variables) + base styles
  App.tsx
  main.tsx
```

**To update any content** (bio, skills, jobs, projects, certificates), edit `src/data/content.ts` only — the components render directly from it, so you won't need to touch JSX for text changes.

## Things to finish before going live

1. **Resume PDF**: drop a file at `public/resume.pdf` — the Hero "Resume" button already links to `/resume.pdf`.
2. **Contact form backend**: the form in `Contact.tsx` currently opens the visitor's email client via a `mailto:` link. For a proper in-page send, wire it to Formspree, Web3Forms, or a small serverless function, then swap out the `handleSubmit` logic.
3. **Project links**: `src/data/content.ts` → `projects` array has `github`/`live` fields. Fill in real repo/demo URLs for KrishiMind if/when you publish that code — the ACADEMIQ repo link currently points at your GitHub profile since a specific repo URL wasn't provided.
4. **GitHub stats**: a live contribution graph wasn't wired in (it needs a GitHub API call or a service like `github-readme-stats`) — worth adding if you want it embedded rather than just linked.
5. **Testimonials**: not included, since no real client/collaborator quotes were provided — add a section only once you have genuine ones; fabricated testimonials undermine credibility with clients and recruiters.
6. Replace the favicon (`public/favicon.svg`) with a proper personal mark/logo if you have one.

## Deployment

### Vercel
```bash
npm i -g vercel
vercel
```
`vercel.json` is already included with the correct build/output settings.

### Netlify
Drag-and-drop the `dist/` folder after `npm run build`, or connect the repo — `netlify.toml` is already configured.

Either way, the build command is `npm run build` and the output directory is `dist`.

## Accessibility & performance notes

- Respects `prefers-reduced-motion` (animations are disabled system-wide when set).
- Visible focus rings on all interactive elements.
- Semantic heading order (`h1` → `h2` → `h3`) throughout.
- Images use `object-cover` with explicit aspect ratios to avoid layout shift.
