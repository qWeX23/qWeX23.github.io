# AGENTS

Static GitHub Pages portfolio for https://qwex.co (default branch `master`). No build step, npm dependencies, or framework: edit `site/` directly.

## Layout
- `site/index.html` — single-page site; sections: `intro`, `experience`, `projects`, `about`, `contact`. No blog section.
- `site/styles.css` — precompiled Tailwind v4 output from the removed React app plus custom `qwex-*` CSS and appended utility rules at the end.
- `site/app.js` — vanilla IIFE; mobile nav menu only.
- `site/headshot.jpg`, `site/qwexlogo.png`, `site/resume.pdf` — published assets. Both `CNAME` and `site/CNAME` must stay `qwex.co`; keep `site/.nojekyll`.
- `site/star-map/` — separate standalone 3D star-map page with its own CSS/JS, vendored Three.js, and local fonts. It is not scanned by `verify-site.py`.
- `scripts/verify-site.py` — deploy contract; `.github/workflows/{ci,deploy}.yml` run it and publish `site/` to `gh-pages`.

## Commands
- Preview: `python3 -m http.server 4174 --directory site` → `http://localhost:4174/`.
- Verify before every push: `python3 scripts/verify-site.py` → must print `Static site verified OK.`
- No test/lint/build commands exist; the verify script is the check. Playwright MCP is configured in `opencode.json` for browser checks.

## Gotchas
- `verify-site.py` requires exact `REQUIRED_FILES` (`index.html`, `styles.css`, `app.js`, `CNAME`, `qwexlogo.png`, `headshot.jpg`, `resume.pdf`) and section IDs `intro, experience, projects, about, contact`, plus valid anchors and local `/...` refs. Update it when renaming/removing files or sections, or CI/deploy fails.
- All site URLs are root-relative (`/styles.css`, `/headshot.jpg`) because the site is served from the `qwex.co` custom domain. Root-level files are repo metadata only.
- Cache-busting is manual: `site/index.html` references `/styles.css?v=...`, `/app.js?v=...`, and `/resume.pdf?v=...` (first 8 chars of `sha256sum <file>`). After editing any of those files, update every matching `?v=` across both `site/index.html` and `site/star-map/index.html`. Without this, GitHub Pages/CDN can serve stale files for hours.
- Do not try to restore `app/`, React/Vite, npm scripts, or Tailwind build tooling. The static conversion happened in `1222e6f`/`a59d6a6`; edit the HTML/CSS directly.
- `site/styles.css` only contains classes from the old Tailwind build plus a few appended rules. New arbitrary Tailwind-style classes in HTML may silently do nothing; append missing rules at the end using existing `--qwex-*` vars and verify computed styles. Do not rename existing class names.
- Keep `site/headshot.jpg` small (currently 512×512, ~50 KB; rendered at 80–96 px) and keep the `<img width="512" height="512">` attributes in sync. Do not reintroduce the old 10.7 MB image.
- `site/resume.pdf` is currently a temporary export of the old BJC 2026 resume (2 pages, 41.9 KB, still has the old "Software Engineer II" title and internal figures). Replace it with the final master export when provided and bump every resume `?v=` link.
- Public-copy guardrails: positioning is Senior Backend Engineer — healthcare payments & claims at scale · 10+ years · Java/Kotlin · Spring Boot · Postgres · AWS. Do not publish internal numbers/names (e.g. `7.8M`, `31 of 32`, `105,241`, `80%`, client/staff or internal tool names) or banned copy (`Full-stack Developer`, `Problem Solver`, `passionate`, `rockstar`, `ninja`, `coming soon`, `Official`).
- Preserve the terminal aesthetic in `TERMINAL_AESTHETIC.md`: reuse `qwex-card`, `qwex-title`, `qwex-hero`, `qwex-btn`, `qwex-link`, and `--qwex-*` CSS variables. Keep 44px minimum touch targets, `aria-label` on icon-only links, and `rel="noopener noreferrer"` on `target="_blank"`.

## Deploy / Rollback
- Pushing to `master` (or `main`) runs `Deploy to GitHub Pages`: verify → `peaceiris/actions-gh-pages@v4` publishes `site/` to `gh-pages` with CNAME `qwex.co`; Pages source is the `gh-pages` branch. `workflow_dispatch` is also enabled; the workflow needs `permissions: contents: write`.
- Wait for the workflow and Pages build before checking https://qwex.co/. Confirm the live HTML references the new `?v=` hashes; CDN may briefly serve previous HTML.
- Rollback: `git revert <commit>` and push to `master`; the deploy workflow republishes `gh-pages`. Verify locally with `python3 scripts/verify-site.py` first.
