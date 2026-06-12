# Neeraj Chaudhari — Portfolio

Personal portfolio website, live at **https://neeraj2606.github.io/Portfolio/**

Built with **React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion**.

## Development

```bash
npm install     # first time only
npm run dev     # local dev server at http://localhost:5173
npm run build   # production build into dist/
```

## Editing content

All text (bio, experience, projects, skills, education, contact info) lives in one file:
**`src/data/content.ts`** — edit it and the whole site updates.

## Resume download

Drop your resume PDF into `public/` named exactly **`Neeraj_Chaudhari_Resume.pdf`** —
the Resume buttons in the navbar and hero link to it.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and
deploys it to GitHub Pages automatically.

> One-time setup: in the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.

## Legacy files

`styles.css`, `script.js`, and the root `Neeraj.JPG` are from the previous static
version and are no longer used — safe to delete.
