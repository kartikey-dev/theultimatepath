# Brand tokens — lotus / sacred geometry revision

The latest client-provided lotus and sacred-geometry image supersedes the previous forest-green / rose-only theme.

Suggested initial CSS variables (sample direction; validate against actual source artwork and WCAG contrast):
```css
:root {
  --color-celestial-ink: #130D1B;
  --color-plum: #2A1738;
  --color-violet: #6B3B78;
  --color-lotus: #B85B91;
  --color-gold: #D5AE62;
  --color-ivory: #F6EFE3;
  --color-muted-on-dark: #BFB1C3;
  --color-line-on-dark: rgba(213, 174, 98, .28);
}
```

Typography:
- Display headings: Playfair Display or Cormorant Garamond.
- Body/UI: Montserrat or DM Sans.
- Keep current `next/font` implementation if already appropriate; avoid introducing remote runtime font requests.
- Use a restrained script face only for signature-style brand details, never for body copy.

Application:
- Deep plum/celestial ink for selected dark sections and footer.
- Warm ivory for long-form copy surfaces.
- Violet and lotus pink for focal accents, card details, and controlled gradients.
- Antique gold for lines, icons, borders, and small highlights.
- Maintain accessible contrast; do not set long paragraphs in gold or low-contrast muted text.
- The reference artwork is a visual guide, not a mandatory full-bleed background on every section.
