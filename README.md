# Portfolio / CV Website

A minimal, professional portfolio built with **React**, **Tailwind CSS**, and **Framer Motion**, designed for deployment on **GitHub Pages**.

## Features

- **Single data source:** All content is driven by `src/data/data.json`.
- **Dark/Light mode** (default: dark) with persistence.
- **Scroll-triggered animations** and horizontal project carousel.
- **Responsive** layout for mobile, tablet, and desktop.
- **GitHub Pages–ready** with correct base URL handling for assets.

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Add your assets** (paths referenced in `data.json`):
   - `public/avatar.jpg` – profile photo
   - `public/cv.pdf` – resume/CV
   - `public/projects/*.png` – project thumbnails
   - `public/logos/*.svg` – company/school logos for Experience & Education

3. **Edit content** in `src/data/data.json` (hero, about, skills, projects, experience, education, contact).

4. **Contact form (optional):** Create a form at [Formspree](https://formspree.io), then set `FORMSPREE_ENDPOINT` in `src/components/Contact.jsx` to your form’s endpoint.

## Scripts

- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run preview` – preview production build locally
- `npm run deploy` – build and deploy to GitHub Pages (uses `gh-pages`)

## Deploy to GitHub Pages

1. In `vite.config.js`, set `base` to your repo path, e.g. `'/my-portfolio/'` for `https://<username>.github.io/my-portfolio/`. Use `'/'` for a user/org site.

2. In `package.json`, set `"homepage": "https://<username>.github.io/my-portfolio"` (or your actual URL).

3. Run:
   ```bash
   npm run deploy
   ```
   This builds the app and pushes the `dist` folder to the `gh-pages` branch.

## Project structure

```
src/
├── data/
│   └── data.json          # Single source of truth for content
├── hooks/
│   └── usePortfolioData.js
├── context/
│   └── ThemeContext.jsx
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Experience.jsx
│   ├── Contact.jsx
│   ├── SectionReveal.jsx
│   └── SkillIcon.jsx
├── App.jsx
├── main.jsx
└── index.css
```
