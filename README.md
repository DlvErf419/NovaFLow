# NovaFlow Landing Page

NovaFlow is a premium, bilingual landing page for a personal productivity and creative workflow product. It is built with plain HTML, CSS, and vanilla JavaScript, with Persian/Farsi as the default language and English as a dynamic toggle.

## Features

- Modern dark interface with glassmorphism, mesh gradients, and premium typography
- Persian RTL and English LTR support
- Local Persian font loading with `@font-face` and `font-display: swap`
- Reload-free language switching from a JavaScript translations object
- Sticky glass navbar with mobile menu
- Scroll progress indicator
- IntersectionObserver reveal animations
- Interactive workflow tabs and staggered section reveals
- Working testimonials carousel with autoplay, dots, buttons, pause on hover, and mobile swipe
- Animated counters and one premium SVG analytics chart with localized hover tooltips
- Trusted-by, roadmap, pricing, comparison, team, newsletter, contact, and CTA sections
- 3D-style CSS/SVG product mockups and floating interface cards
- Lightweight parallax layers
- Magnetic buttons and subtle custom cursor on pointer devices
- FAQ accordion with accessible button states
- Responsive layout for desktop, tablet, and mobile
- Respects `prefers-reduced-motion`
- Zero dependencies and no build step

## Technologies

- HTML5
- CSS3 with custom properties
- Vanilla JavaScript
- Inline SVG illustrations and icons

## How To Run

Open `index.html` directly in your browser.

No package install, build command, or local server is required.

If an old PWA from another project is still controlling a reused dev origin, serve NovaFlow from a different unused port, for example:

```bash
python -m http.server 8088
```

Then open `http://localhost:8088`.

## Folder Structure

```text
.
|-- index.html
|-- styles.css
|-- script.js
|-- README.md
`-- fonts/
    `-- woff2/
        |-- Dana-Regular.woff2
        |-- Dana-DemiBold.woff2
        `-- other Dana weights
```

## Customization Guide

- Change text content in the `translations` object inside `script.js`.
- Adjust colors, spacing, radii, and typography from the CSS variables in `:root` inside `styles.css`.
- Persian typography uses the local Dana font files from `fonts/woff2`. English typography uses the system stack from `--font-en`.
- Add or remove sections in `index.html`, then mirror any translated text keys in `script.js`.
- Update chart values in `initAnalyticsChart()` inside `script.js`.
- Replace the placeholder GitHub link in the open-source section with your repository URL.
- Persian is the default language. To change the default, update `state.language` and the initial `applyLanguage` logic in `script.js`.

## Accessibility Notes

- Semantic sections and headings are used throughout the page.
- Navigation, language toggle, and FAQ controls are keyboard-friendly.
- The page updates `html` `lang` and `dir` attributes dynamically.
- Motion is reduced for users who prefer less animation.

## License

MIT is suggested for open-source release.
