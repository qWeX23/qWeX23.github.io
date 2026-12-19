# AGENTS

This file guides agentic contributors in this repo.

## Repository layout
- `site/` static HTML/CSS/JS site published to GitHub Pages.
- `scripts/verify-site.py` validates the deployable site.
- `.github/workflows/` CI and deploy workflows.
- `CNAME` GitHub Pages custom domain.

## Working files
- Edit site files under `site/`.
- Entry HTML: `site/index.html`.
- Styles: `site/styles.css` (precompiled Tailwind CSS; edit carefully or regenerate from source classes).
- Behavior: `site/app.js` (mobile menu and blog post toggles).
- Static assets: `site/headshot.jpg`, `site/qwexlogo.png`, `site/resume.pdf`.

## Preview
- `python3 -m http.server 4174 --directory site`
- Open `http://localhost:4174/`.

## Verify
- `python3 scripts/verify-site.py`
- Checks required files, CNAME, local assets, anchors, and required section ids.

## CI / CD
- CI runs in `.github/workflows/ci.yml`.
- Deploy workflow in `.github/workflows/deploy.yml` verifies `site/` and publishes it to `gh-pages`.
- GitHub Pages serves `gh-pages` at `https://qwex.co/`.

## Code style overview
- Plain semantic HTML, hand-edited CSS, and vanilla JavaScript (IIFE, double quotes).
- No Node build step, no npm dependencies, no framework.
- Keep class names used by `site/styles.css` intact.
- Blog posts are pre-rendered HTML inside `<template data-post="...">` elements and toggled from buttons with `data-post`.

## Accessibility
- Include `aria-*` when needed for interactive elements.
- Buttons and links should be keyboard-accessible.
- Use `rel="noopener noreferrer"` for new tabs.

## Deployment notes
- GitHub Pages uses `CNAME` and the `gh-pages` branch.
- All asset paths are root-relative (`/styles.css`, `/headshot.jpg`, etc.) for the custom domain.
- The deploy workflow requires `contents: write` permission.

## Content and data
- Project cards, bio, contact links, and blog entries are static content in `site/index.html`.
- Keep copy consistent with existing sections.

## Contact
- Project owner: Benjamin Churchill.
- Website: https://qwex.co
