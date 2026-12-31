# Design System & Component Conventions

Visual identity and UI component rules for the portfolio and blog.

## Visual Identity

The visual identity is strictly **black and white** at its core. Keep surfaces flat: omit gradients, textures, and shadows in the base theme.

### Color Palette & Tokens

Defined as CSS custom properties in `styles/globals.css` and exposed as Tailwind colors in `tailwind.config.ts`:

- **Fills only**: `--color--foreground` (`foreground`: black light / near-white dark) and `--color--background` (`background`: white light / deep-navy `hsl(220.9, 39.3%, 11%)` dark). `--color--surface` and `--color--on-surface` alias background/foreground.
- **Accents only**: `--color--primary` (`primary`: crimson light / sky-blue dark), `--color--secondary` (`secondary`: pink), and `--color--underline` (`underline`: secondary in light mode, primary in dark mode). Reserve accents for hover underlines and focus states — keep fills and backgrounds monochrome.
- **Dark mode**: Class-based via `next-themes` (`.dark` on `<html>`).

### Typography

Fonts are loaded in `components/fonts.ts`:

- **Logo**: Long Cang (`longCang`)
- **UI**: Raleway (`raleway`) — use weight for emphasis (`font-light` 300 base with `font-black` 900 on emphasized words)
- **Blog editorial**: Merriweather (`merriweather`)
- **Code**: Noto Sans Mono (`notoSansMono`)
- **Headings**: Always `uppercase`, Raleway light with black-weight accents on the emphasized word.

### Shape, Borders & Hover States

- **Border radius**: `0` everywhere — flat, square corners throughout.
- **Borders**: `1px solid currentColor` on cards; `2px solid` on CTA/submit buttons.
- **Nav links**: 4px underline bar that animates `scaleX` from left to right via `WithUnderline`.
- **CTA/submit buttons**: Fill inverts on hover (transparent → `bg-zinc-900` / `bg-foreground`, text flips to contrast).
- **Footer logo**: Dims to `text-foreground/40` on hover with monochrome styling.

## Styling & Component Conventions

- **Tailwind + CSS Modules**: Use Tailwind with the semantic color tokens above; use CSS Modules (`styles/*.module.css`) for page-specific styles.
- **Semantic element wrappers**: Use components from `/components/elements/` (`A`, `P`, `H1`–`H4`, `Pre`, `Code`, `Img`, `Video`, `Table`, `Ul`, `Ol`, `Blockquote`) in page content instead of raw HTML elements.
- **Key shared components**:
  - `WithUnderline` (`components/elements/with-underline.tsx`) — nav link hover bar (4px height, `scaleX` left→right, `bg-zinc-900/60` light / `dark:bg-slate-300`).
  - `ContactCTA` (`components/contact/cta.tsx`) — "Contact" button shared by desktop nav and mobile menu overlay.
  - `MobileMenu` (`components/menu/mobile.tsx`) — full-screen overlay triggered by an asymmetric 3-line hamburger (22/16/10px); dark mode and language toggles live at the bottom of this overlay rather than in the header.
