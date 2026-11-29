# Forvanta website

A static, multi-page website with reusable build-time HTML components. No framework, runtime server, external packages or database is required. Node.js 20+ is used only to generate the site. The output is ordinary HTML, CSS and JavaScript.

## Quick start

1. Open this folder in VS Code and a terminal.
2. Run `npm run build` to generate `docs/`.
3. Preview `docs/` using VS Code Live Server (open `docs/index.html`) or run `python -m http.server 8000 --directory docs` and visit `http://localhost:8000`.
4. Run `npm test` to rebuild and check layout, navigation, unique IDs, internal links, shared footer/dialog and page titles.

No `npm install` is needed. Run the build after every source change, then refresh your browser. Never edit `docs/` manually: the build replaces it completely.

## Architecture

```text
src/
  layouts/base.html               Shared HTML document structure
  components/                     Header, footer, head, logo, consultation dialog
  data/pages.json                 Page titles, descriptions, structured data
  data/navigation.json            Shared navigation links
  pages/
    index/page.html               Homepage section order and sheet wrappers
    index/sections/               Homepage section markup
    about/                        About page and sections
    services/                     Services page and sections
    contact/                      Contact page and sections
  assets/
    css/main.css                  Ordered stylesheet imports
    css/foundation/               Tokens, base styles, accessibility overrides
    css/components/               Core components, footer, dialog and motion
    css/themes/                   Existing visual theme overrides
    css/responsive/               Existing responsive overrides
    js/                           Independent behaviour modules
  favicon.svg
scripts/build.mjs                 Dependency-free static build
tests/site.test.mjs              Static regression checks
docs/                            Generated deployment files (commit these)
```

### How to change the website later

| Task | Edit |
| --- | --- |
| Change footer text, links or markup | `src/components/footer.html` |
| Redesign footer layout | `src/assets/css/components/footer.css` |
| Change header markup | `src/components/header.html` |
| Change main navigation or labels | `src/data/navigation.json` |
| Change shared logo | `src/components/logo.html` (favicon separately) |
| Change common metadata | `src/components/head.html` |
| Change individual SEO titles/descriptions | `src/data/pages.json` |
| Rearrange homepage sections | `src/pages/index/page.html` |
| Rewrite a section | Corresponding `src/pages/<page>/sections/*.html` |
| Adjust colours, spacing, fonts | `src/assets/css/foundation/tokens.css` |
| Redesign header styles | `components/core.css`, `themes/components.css`, `themes/site.css` and responsive files (relative to `src/assets/css/`) |
| Change form download behaviour | `src/assets/js/forms.js` |

`<!-- @include components/footer.html -->` includes a reusable file at build time. Paths are relative to `src/`. Includes must occupy a whole line. `<!-- @slot content -->` is a layout placeholder replaced by the build script. New pages need a unique slug, filename, metadata and a `src/pages/<slug>/page.html` file; update navigation and the static test page list if needed. Keep existing anchor IDs when editing sections because other pages link to them.

### CSS design decisions

Existing CSS was already tokenized. The main cascade order is intentionally preserved for the existing theme and responsive styles rather than attempting a risky full visual rewrite. Footer-specific rules are consolidated into one file; the copyright is grouped as two flex items and the footer stacks on very narrow screens. Some non-footer component styles still have multiple overrides; consolidate them as each component is redesigned and visually tested. Use rem for scalable text and spacing, px for thin borders, flexible grids and relative widths, and avoid unnecessarily broad selectors for new components.

### GitHub Pages deployment

This project uses `docs/` as the generated publish directory, retaining the original URLs such as `about.html` and `services.html`.

1. Make a backup or a new branch of your existing repository. Copy the refactored project contents into its working tree, keeping your existing `.git/` folder. Remove old root HTML files, root `app.js`, old `components/`, root `assets/` and root `favicon.svg` after confirming their replacements in `src/` and `docs/`.
2. Run `npm test`, commit the source **and** generated `docs/`, and push to `main`.
3. In repository Settings → Pages, choose Deploy from a branch, `main`, `/docs`, and Save. If the existing Pages configuration uses GitHub Actions instead, configure that workflow to publish `docs/` or switch to branch deployment.
4. Rebuild and commit the updated `docs/` whenever you change `src/`. The generated `.nojekyll` file tells Pages to serve static output directly.

No live deployment was performed by this refactor. Keep the old branch until the new site is verified.

### Functional behaviour and limitations

The contact and consultation forms are previews: they download a local text file, not send email or store submissions. A status message now exists on both forms. Their submit buttons stay disabled until JavaScript binds the local download handlers. Without JavaScript, shared HTML still renders and mobile navigation is visible; other interactive features such as the solution selector need JavaScript. Existing reveal animations and modal interactions are retained. Unique page titles now use the original Open Graph title metadata.

Static regression checks passed. Browser checks could not run here because Chromium navigation was blocked by the environment (ERR_BLOCKED_BY_ADMINISTRATOR). Before publishing, verify desktop and mobile layouts, menu toggling, keyboard focus, consultation modal, solution selector, FAQs and both form downloads in a normal local browser. No pixel-perfect visual equivalence is claimed.
