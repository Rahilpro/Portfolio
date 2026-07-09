# Rahil Shaikh — Portfolio

A React + Vite + Tailwind CSS + Framer Motion portfolio site: hero, about, skills, merged experience timeline, projects, certifications, a live embedded Power BI dashboard, and a contact section with downloadable resumes.

## Before you deploy — edit these

1. **`src/data.js`** — the `profile.github` field is currently just `https://github.com/`. Replace it with your real profile URL, e.g. `https://github.com/<your-username>`. Also add real project repo links to the `link` field on each entry in `projects` if you want "Live" buttons to appear.
2. **Resumes** — the two PDFs you uploaded are in `public/resumes/`. Replace them any time by dropping a new file in with the same name (or update the filenames in `src/data.js` under `profile.resumes`).
3. **Power BI link** — already wired up in `src/data.js` (`profile.powerbi`) from your "Publish to web" embed URL. Anyone with this link can view the report, so don't publish sensitive data this way.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Deploy to GitHub Pages (free, stays live indefinitely)

This repo already includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that builds and deploys automatically on every push to `main`.

1. Create a new repo on GitHub and push this project to it:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. On GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Push any change to `main` (or re-run the workflow from the Actions tab) — the site deploys automatically.
4. Your site will be live at `https://<your-username>.github.io/<your-repo>/`.

Because `vite.config.js` uses `base: './'` (relative paths), this works regardless of your repository name — no extra config needed.

## Tech stack

- React 19 + Vite
- Tailwind CSS 3
- Framer Motion (scroll animations, hover effects, typewriter hero text)
- react-icons

## Project structure

```
src/
  data.js              content: profile, skills, experience, projects, certifications
  components/          Navbar, Hero, About, Skills, Experience, Projects,
                        Certifications, PowerBI, Contact, Footer, ScrollProgress, BackToTop
  hooks/useTypewriter.js
public/resumes/         downloadable resume PDFs
```
# Portfolio
