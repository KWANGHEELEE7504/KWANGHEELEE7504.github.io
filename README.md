# GitHub Pages Developer Portfolio (MVP)

One-page bilingual (`ko/en`) developer portfolio built with plain `HTML/CSS/JS`.

## Structure

- `index.html`: semantic one-page layout
- `assets/styles.css`: design tokens, responsive layout, animation
- `assets/app.js`: JSON fetch, section rendering, language toggle
- `data/content.json`: portfolio content source
- `.github/workflows/deploy.yml`: GitHub Pages automatic deployment

## Edit Portfolio Content

Update only `data/content.json` to change:

- profile intro and CTA text
- skills
- project cards (3 sample items included)
- contact links

All user-facing strings should stay in both `ko` and `en`.

## Local Preview

Because the page loads JSON via `fetch`, use a static server:

```bash
python -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

## GitHub Pages Deployment

1. Push this repository to GitHub.
2. In repository settings, open `Pages`.
3. Ensure source is set to `GitHub Actions`.
4. Push to `main` branch. Deployment will run automatically.

## Replace Placeholder Values

- Update `username` in:
  - `index.html` (`og:url`, `og:image`, twitter image)
  - `data/content.json` (GitHub/LinkedIn URLs)

This project assumes the final URL target is `https://username.github.io/`.
