# MiND Lab website

Static HTML site for the **Multimodal Neurodevelopment Lab** at the Bloorview
Research Institute, Holland Bloorview Kids Rehabilitation Hospital.

## Structure

- `index.html` — home
- `research.html`, `people.html`, `publications.html`, `news.html`, `resources.html`, `contact.html`
- `assets/` — CSS, JS, logo files
- `tweaks-panel.jsx`, `tweaks.jsx` — in-page tweak controls (dev only; harmless in prod)

No build step. Pure HTML/CSS/JS — opens directly in any browser.

## Deploying to GitHub Pages

This repo is `the-MiND-lab/the-MiND-lab.github.io` — a **user/org site**, so
GitHub Pages serves the root of the `main` branch as `https://the-mind-lab.github.io/`.

1. Commit and push these files to `main`.
2. In repo Settings → Pages, confirm "Deploy from branch" = `main`, `/ (root)`.
3. First deploy takes ~1 min.

### Optional: add a `.nojekyll` file

GitHub Pages runs Jekyll by default. Since this site isn't a Jekyll project
and we don't need any of its features, add an empty `.nojekyll` file at the
repo root to skip that step and speed up builds.

```bash
touch .nojekyll
```

## Local preview

Any static server works. The simplest:

```bash
python3 -m http.server 8080
# then open http://localhost:8080/
```

## Editing

- Copy / paragraphs live in each `.html` page directly.
- Shared nav/footer content is in `assets/partials.js` (`MiND.NAV_LINKS`, `MiND.renderFooter`).
- Colors, type, spacing tokens are CSS variables at the top of `assets/site.css`.
- The in-page Tweaks panel is developer-only — it persists changes to the `EDITMODE-BEGIN/END` block in `tweaks.jsx` while iterating, but final values can be frozen there.
