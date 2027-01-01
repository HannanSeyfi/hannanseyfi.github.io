# Hannan Seyfi — academic website

Personal research website for PhD applications, published at [hannanseyfi.github.io](https://hannanseyfi.github.io/).

## Edit and build

The site uses static HTML, CSS, and a small progressive-enhancement script. No Ruby, Node.js packages, or external font services are required.

- Page content: `site_src/pages/*.html`
- Page titles, descriptions, and URLs: `site_src/pages.json`
- Shared navigation, metadata, and footer: `site_src/layout.html`
- Styles and mobile menu: `assets/site.css` and `assets/site.js`
- Appearance initialization and menu: `assets/theme.js` (loaded before the stylesheet to prevent a theme flash)

The header appearance button offers System, Light, and Dark. It defaults to the device's appearance, remembers an explicit choice in browser storage, and keeps open tabs in sync. System mode follows device changes immediately. Printing uses light colors regardless of the screen theme.

After changing source content or the layout, run:

```sh
python scripts/build_site.py
python scripts/check_site.py
```

Commit the generated HTML pages, sitemap, and robots file alongside the source. GitHub Pages publishes static files from the root of the `main` branch. `.nojekyll` disables the previous Jekyll build.

## Local preview

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. Check the homepage and the research, projects, experience, CV, and 404 pages at desktop and mobile widths.

## CV updates

The 1 January 2027 PDF was compiled from `PhD/Hannan_Seyfi_CV_PhD_v5.tex` in Overleaf. For future edits, create a new version there, compile it, and replace `Hannan_Seyfi_CV.pdf` and the legacy `resume.pdf` with the same export. Update the HTML content and the visible update date in the shared layout and CV introduction.

The existing `/projects/`, `/resume/`, `/Hannan_Seyfi_CV.pdf`, and `/resume.pdf` URLs remain available. `/resume/` now provides an accessible HTML CV with view and download links.

The thesis results and the ICSPIS 2026 conference paper appear in separate entries. The MSc was completed in October 2026. Hannan presented the anchoring paper at ICSPIS in December 2026. Add the proceedings link when available.
