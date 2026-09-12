# MakeIT4u typography system

MakeIT4u uses **Manrope** for headings and **DM Sans** for body and interface text. The pairing is confident and technical without feeling mechanical: Manrope supplies a distinctive, composed display voice while DM Sans keeps longer reading and controls exceptionally clear.

Both are variable fonts loaded through Next.js `next/font/google` in `src/app/fonts.ts`. Next.js optimizes and self-hosts these build assets, so visitors do not make font requests to Google. Only the Latin subset is loaded.

| Style class | Family | Weight | Size | Leading | Tracking |
| --- | --- | --- | --- | --- | --- |
| `type-display` | Display | 700 | 44-88px | 1.04 | -0.055em |
| `type-h1` | Display | 700 | 36-64px | 1.10 | -0.045em |
| `type-h2` | Display | 700 | 30-48px | 1.15 | -0.035em |
| `type-h3` | Display | 700 | 24-34px | 1.20 | -0.025em |
| `type-h4` | Display | 700 | 20-24px | 1.30 | -0.015em |
| `type-body-large` | Body | 400 | 18-20px | 1.65 | -0.01em |
| `type-body` | Body | 400 | 16px | 1.60 | -0.005em |
| `type-body-small` | Body | 400 | 14px | 1.55 | 0 |
| `type-caption` | Body | 500 | 12px | 1.40 | 0.02em |
| `type-navigation` | Body | 600 | 14px | 1.20 | -0.01em |
| `type-button` | Body | 600 | 14px | 1.20 | -0.005em |
| `type-label` | Body | 600 | 14px | 1.20 | 0.01em |

Display, H1, H2, H3, H4, and body-large styles scale with `clamp()` for a controlled responsive range. Use semantic HTML (`h1`-`h4`, `p`, `label`, `button`, `nav`) first, then attach the matching class for visual presentation. Do not use typography classes to change document hierarchy.
