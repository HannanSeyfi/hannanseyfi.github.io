# Hannan Seyfi — Academic Website

[Visit website](https://hannanseyfi.github.io/) · [Research](https://hannanseyfi.github.io/research/) · [Projects](https://hannanseyfi.github.io/projects/) · [Curriculum Vitae](https://hannanseyfi.github.io/resume/)

My academic website brings together my research on machine unlearning, model editing, and large language model behaviour, along with selected software projects and professional experience.

## Features

- Research summaries with experimental results and links to supporting work
- An [interactive comparison](https://hannanseyfi.github.io/research/#unit-comparison) showing how a change of units affects LLM estimates, with controls for model, quantity, and thinking mode
- Software projects with links to source code and releases
- An academic CV available in [HTML](https://hannanseyfi.github.io/resume/) and [PDF](https://hannanseyfi.github.io/Hannan_Seyfi_CV.pdf)
- Responsive layouts with light, dark, and system appearance settings

## Technology

| Component | Technology |
| --- | --- |
| Frontend | HTML, CSS, and JavaScript |
| Static site generation | Python standard library |
| Hosting | GitHub Pages |

## Repository structure

```text
├── assets/            # Styles, scripts, fonts, and icons
├── scripts/           # Build and validation scripts
├── site_src/
│   ├── pages/         # Individual page content
│   ├── layout.html    # Shared layout and navigation
│   └── pages.json     # Page titles, descriptions, and URLs
├── index.html         # Generated homepage
└── README.md
```

## Local development

Use Python 3.10 or later. No third-party packages are required.

Edit page content and templates in `site_src/`. From the repository root, build the site and check the generated pages, links, and metadata.

```sh
python scripts/build_site.py
python scripts/check_site.py
```

Start a local server and open [the preview](http://127.0.0.1:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

## Deployment

GitHub Pages serves the repository root on `main`. Commit the generated HTML, sitemap, and robots file alongside the source whenever they change.
