# Sebastian Vargas: Portfolio

This repository is the source of **[sebas-cat.github.io](https://sebas-cat.github.io/)**, a one-page portfolio with my projects, experience and credentials. It is a small static site that checks and deploys itself on every push to `main`.

Three things keep it that way:

1. **It is static and small.** React, TypeScript and Vite build plain HTML, CSS and JavaScript, with no backend and no runtime dependencies beyond React.
2. **Content is data, not markup.** Projects, experience and credentials live in typed data files, so adding one is a single edit.
3. **Every push is checked before it goes live.** GitHub Actions lints, type-checks and builds the site, then publishes it to GitHub Pages.

---

## 1. It is static and small

| Layer | Choice |
|---|---|
| UI | React 19, TypeScript 6 (strict) |
| Build | Vite 8 |
| Styles | One plain CSS file (`src/index.css`) with design tokens, no framework |
| Fonts | Neue Montreal, self-hosted as WOFF2; system monospace for labels |
| Hosting | GitHub Pages |

Design rules the CSS follows:

- **Monochrome.** Black, white and greys only, with no accent color.
- **Editorial layout.** Small uppercase mono labels carry the hierarchy, and size is kept for content.
- **Motion only when it is welcome.** Scroll reveals and the hero entrance run only under `prefers-reduced-motion: no-preference`.
- **Keyboard friendly.** Links show a monochrome focus ring, and decorative symbols are hidden from screen readers.

## 2. Content is data, not markup

| To change | Edit |
|---|---|
| Projects | `src/data/projects.ts`. The first project is shown as the featured one. |
| Experience | `src/data/experience.ts` |
| Certifications and courses | `src/data/certs.ts`. `kind` puts each entry in the right list. |
| Hero | `src/components/webHero.tsx` |
| About, Education and Contact | `src/App.tsx` |
| Page title and link preview | `index.html` and `public/og-image-v2.png` (1200 × 630) |

## 3. Every push is checked before it goes live

`.github/workflows/deploy.yml` runs on every push to `main`:

1. `npm ci`
2. `npm run lint` (ESLint)
3. `npm run build` (`tsc -b`, then `vite build`)
4. Uploads `dist/` and deploys it to GitHub Pages.

If lint or the type check fails, nothing is deployed and the live site stays as it was.

---

## How to run it

**Requirements:** Node.js 22 or later (the workflow uses 22).

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Local server with hot reload |
| `npm run lint` | ESLint |
| `npm run build` | Type-check, then build to `dist/` |
| `npm run preview` | Serve the built `dist/` locally |

## Project structure

```
public/            favicon, og-image, robots.txt, sitemap.xml
src/
  main.tsx         entry point
  App.tsx          page layout and sections
  index.css        all styles and design tokens
  components/      Section, WebHero, ProjectCard, ExperienceItem, CertsGroup
  data/            projects, experience, certs
  hooks/           useInView (scroll reveal)
  assets/fonts/    Neue Montreal WOFF2 files
```
