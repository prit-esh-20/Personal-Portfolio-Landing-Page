# Pritesh Mahajan — Personal Developer Portfolio

A premium one-page portfolio built with **vanilla HTML5, CSS3 and JavaScript**. No frameworks, no build step, no dependencies.

## Structure

```
portfolio/
├── index.html   Semantic markup for all sections
├── style.css    Design system, layout, responsive rules and animations
├── script.js    Navigation, reveals, cursor effects, form validation
├── README.md    This file
└── images/      (optional local assets — not required by the current design)
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
# any static server works, for example:
npx serve .
# or
python -m http.server 8080
```

There is no build step.

## Sections

1. Navigation bar (floating, glass on scroll, active-link tracking, mobile menu)
2. Hero (`#home`)
3. About (`#about`) — label "01 / ABOUT"
4. Skills (`#skills`) — label "02 / EXPERTISE"
5. Projects (`#projects`) — label "03 / SELECTED WORK"
6. Contact (`#contact`) — label "04 / CONTACT"
7. Footer

## Design system

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#050606` | Page background |
| `--text` | `#F5F3EF` | Primary text |
| `--accent` | `#CBFF00` | Acid lime highlights and CTAs |
| `--card` | `#111412` | Card surfaces |
| `--muted` | `#858D87` | Secondary text |
| `--border` | `#292E2A` | Borders |

Fonts (Google Fonts): **Space Grotesk** for headings, **Inter** for body text, **JetBrains Mono** for small labels.

## Contact details

| Item | Value | Where |
| --- | --- | --- |
| Email | `priteshmahajan85@gmail.com` | `index.html` (nav CTA, mobile menu, contact link, form hint, footer), `script.js` (`CONTACT_EMAIL`) |
| LinkedIn | `https://www.linkedin.com/in/pritesh-mahajan-99696a349` | `index.html` (contact section, footer) |
| GitHub | `https://github.com/prit-esh-20` | `index.html` (contact section, footer) |

Email links use `mailto:`. LinkedIn and GitHub links open in a new tab with `rel="noopener noreferrer"`.

## Placeholder to replace

| Item | Current value | Where |
| --- | --- | --- |
| Open Graph URL / image | `https://pritesh-portfolio.example.com/...` | `index.html` `<head>` |

Search for `PLACEHOLDER` in the source files to find it.

## Project preview visuals

Each project card shows a real screenshot stored in `images/`:

- `images/astravision-dashboard.png` — AstraVision card
- `images/shopsphere.png` — ShopSphere card

Both images sit in a dark, rounded frame (`aspect-ratio: 2 / 1`, `object-fit: contain`) so the full screenshot is visible and never cropped. On hover the image scales slightly, shifts a few pixels toward the pointer (desktop only) and the frame border gets a lime glow. The card and the preview link to the live demo as before.

## Contact form

The form has no backend. It validates all fields on the client (required fields, email format, minimum lengths), then opens the visitor's email app with a pre-filled `mailto:` message. It does **not** claim the message was sent. The status text says the email app should be open and that the visitor must press Send there.

To connect a real service later, replace the `form.addEventListener('submit', ...)` mailto block in `script.js` with a `fetch()` call to your endpoint or form service.

## Accessibility & performance notes

- One `<h1>`, ordered `<h2>`/`<h3>` headings, semantic landmarks (`header`, `nav`, `main`, `section`, `footer`).
- Skip link, visible `:focus-visible` outlines, keyboard-operable menu with focus trap and Escape to close, `aria-expanded` / `aria-hidden` / `aria-current` / `aria-invalid` / `aria-live` where needed.
- Animations use `transform` and `opacity`. All motion is disabled under `prefers-reduced-motion: reduce`.
- Cursor glow, magnetic buttons and card spotlights run only on `(hover: hover) and (pointer: fine)` devices.
- Scroll listeners are passive and throttled with `requestAnimationFrame`.
- External links use `target="_blank" rel="noopener noreferrer"`.

## Browser support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari). Uses `IntersectionObserver`, CSS custom properties, `clamp()`, `aspect-ratio` and `backdrop-filter`.
