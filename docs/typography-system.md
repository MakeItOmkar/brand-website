# MakeIT4u typography system

MakeIT4u uses **Plus Jakarta Sans** for headings and body text, and **Geist** for technical labels and UI hints. The pairing is modern and geometric: Plus Jakarta Sans provides a friendly yet technical display voice, while Geist reinforces the "tech-focused" agency identity with its monospaced character.

Both are loaded through Next.js `next/font/google` in `src/app/fonts.ts`. Next.js optimizes and self-hosts these build assets. Only the Latin subset is loaded.

## Type scale

| Style class | Family | Weight | Size | Leading | Tracking |
| --- | --- | --- | --- | --- | --- |
| `type-display` | Plus Jakarta Sans | 800 | 40-72px | 1.08 | -0.04em |
| `type-h1` | Plus Jakarta Sans | 700 | 36-48px | 1.17 | -0.02em |
| `type-h2` | Plus Jakarta Sans | 700 | 28-32px | 1.25 | -0.02em |
| `type-h3` | Plus Jakarta Sans | 700 | 20-24px | 1.30 | -0.02em |
| `type-h4` | Plus Jakarta Sans | 600 | 18-20px | 1.40 | -0.015em |
| `type-body-large` | Plus Jakarta Sans | 500 | 18px | 1.56 | 0 |
| `type-body` | Plus Jakarta Sans | 500 | 16px | 1.50 | 0 |
| `type-body-small` | Plus Jakarta Sans | 500 | 14px | 1.50 | 0 |
| `type-caption` | Geist | 600 | 12px | 1.40 | 0.05em |
| `type-navigation` | Geist | 600 | 14px | 1.20 | 0.05em |
| `type-button` | Geist | 600 | 14px | 1.20 | 0.05em |
| `type-label` | Geist | 600 | 14px | 1.20 | 0.05em |

## Guidelines

- **Headings:** Set in Extra Bold (`800`) or Bold (`700`) with tight letter-spacing to create high-impact, editorial visual anchors.
- **Body:** Set in Medium (`500`) weight. Using a slightly heavier weight than "Regular" ensures legibility against dark backgrounds and prevents the "thinning" effect often seen with light text on dark surfaces.
- **Labels:** Use Geist for technical data, labels, and small UI hints to reinforce the "tech-focused" agency identity. Labels use uppercase with `0.05em` letter-spacing.

Display, H1, H2, H3, H4, and body-large styles scale with `clamp()` for a controlled responsive range. Use semantic HTML (`h1`-`h4`, `p`, `label`, `button`, `nav`) first, then attach the matching class for visual presentation.
