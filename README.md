# Anuj — Portfolio

A cinematic, dark-mode developer portfolio built with React, TypeScript, Vite, Tailwind CSS and Framer Motion.

## Stack
- **React 19 + TypeScript** — component architecture
- **Vite** — dev server & build
- **Tailwind CSS** — obsidian/slate dark theme with amber + cyan accents
- **Framer Motion** — scroll reveals, magnetic buttons, animated system-trace diagram
- **Lucide React** — iconography

## Getting started

```bash
npm install
npm run dev       # start dev server at http://localhost:5173
npm run build     # production build to /dist
npm run preview   # preview the production build
```

## Structure

```
src/
  components/
    ui/               # small reusable primitives (buttons, headings, icons, hero visuals)
    Navbar.tsx
    Hero.tsx
    About.tsx
    Projects.tsx
    ProjectCard.tsx
    SkillsMatrix.tsx
    Contact.tsx
    Footer.tsx
  data/
    projects.ts       # project content — edit this to add/update projects
  index.css           # Tailwind entry + design tokens (fonts, focus ring, scrollbar)
  App.tsx             # page composition
tailwind.config.js     # obsidian/amber/cyan color system, type scale, custom shadows/keyframes
```

## Editing content

- **Projects** — edit `src/data/projects.ts`. Each entry needs a `title`, `description`, `stack`, and optional `github` / `live` links.
- **Resume / contact email** — update the `mailto:` address in `src/components/Contact.tsx` and `Hero.tsx`'s GitHub link.
- **Colors** — the full palette lives in `tailwind.config.js` under `theme.extend.colors` (`obsidian`, `slate`, `ink`, `amber`, `cyan`).

## Deploying

The build output in `/dist` after `npm run build` is static and can be deployed to Vercel, Netlify, GitHub Pages, or any static host.
