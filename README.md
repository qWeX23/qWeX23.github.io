# qWeX23.github.io

Personal portfolio website for Benjamin Churchill, deployed at [qwex.co](https://qwex.co).

## Repository Structure

- `/site` - Static HTML, CSS, and JavaScript site published to GitHub Pages
- `/site/star-map` - Standalone 3D Star Map page (vendored Three.js, local fonts, and plain-HTML text fallback) served at `/star-map/`
- `/scripts/verify-site.py` - Validates the static site before deploy
- `/.github/workflows` - CI/CD pipelines for verification and deployment
- `/CNAME` - Custom domain configuration for GitHub Pages

## Development

There is no build step. Edit the files in `/site` directly and preview them with any static file server:

```bash
python3 -m http.server 4174 --directory site
# open http://localhost:4174/
```

Run the site checks with:

```bash
python3 scripts/verify-site.py
```

## Deployment

The site deploys automatically to GitHub Pages when changes are pushed to the `main` or `master` branch. The deployment workflow verifies the site and publishes the `/site` directory to the `gh-pages` branch, which serves `https://qwex.co/`.

## Tech Stack

- Plain HTML, CSS, and JavaScript (no build step or runtime framework)
- Precompiled Tailwind CSS output in `site/styles.css`
- IBM Plex Mono webfont from Google Fonts

## License

All rights reserved.
