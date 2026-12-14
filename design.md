# Design: Squares Pharma Consulting

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: modern-minimal
- Shape of the first page: Index-First
- Theme: Coral
- Axes: light/grotesk-sans/warm · posture: restrained

## Tokens
`tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(97% 0.006 55);  --color-paper-2: oklch(94.5% 0.007 55);  --color-paper-3: oklch(91.5% 0.009 55);
  --color-ink: oklch(21% 0.012 38);  --color-ink-2: oklch(29% 0.013 40);  --color-muted: oklch(47% 0.013 45);  --color-rule: oklch(87% 0.009 55);
  --color-cotton: oklch(98.8% 0.0045 80);  --color-desk: oklch(94.3% 0.008 64);  --color-board: oklch(22% 0.011 40);  --color-board-type: oklch(96.5% 0.006 70);
  --color-accent: oklch(74% 0.125 30);  --color-accent-2: oklch(54% 0.165 29);  --color-paid: oklch(55.5% 0.15 33);  --color-focus: oklch(54% 0.17 30);
  --font-display: "General Sans", ui-sans-serif, system-ui, sans-serif;  --font-body: var(--font-display);  --font-outlier: "Geist Mono", ui-monospace, monospace;
  --radius-card: 8px;  --radius-stock: 8px;  --radius-input: 6px;  --radius-groove: 12px;  --rule-hair: 1px;
  --shadow-card: 0 1px 2px oklch(20% 0.01 35 / 0.05);
}
```
The spacing scale, the type scale, the easings, the SVG texture URLs (`cotton.svg`, `felt.svg`), and the durations are the scaffold's and live in `tokens.css`.

## Controls
- Primary: `.btn--ink` (`--color-board` fill, `--color-board-type` text, `--cast-stock`) · `8px` radius · `48px` height · one filled primary per screen
- Secondary: `.btn--card` (`--color-cotton` stock, `--edge-stock`, `--cast-stock`) · `8px` radius · `48px` height
- Segmented choice: `.groove` pressed well (`12px` radius) holding `.groove__btn` cotton cards (`44px` height)

## Motion
- Character: calm; one once-on-load settle on the hero dossier tableau; no reveals below the fold; under `prefers-reduced-motion: reduce` everything renders in its final state at once.

## Multi-page rules
- All routes share the sticky `.masthead` (with `aria-current="page"` on the active destination) and `.letter-close` footer.
- Homepage uses the `Stage` hero posture; subpages use the `Banner` hero posture on `.desk` with a breadcrumb back to Home (`./index.html`), differing in body composition (asymmetric prose, ruled rows, stat rows, bio dossiers, switcher, form, long legal document).
- No literal colors or `font-family` values outside `tokens.css`; no eyebrows, no tracked caps at `<= 15px`, no middle-dot meta strings, no em/en dashes, curly quotes only in prose.

## Exports
`tokens.css` and `base.css` in this project.
