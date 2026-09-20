# MakeIT4u iconography system

MakeIT4u uses **[Lucide](https://lucide.dev/)** through `lucide-react` as its only icon library. Do not add another icon package, copy arbitrary SVGs into components, or mix visual styles.

## Use the shared wrapper

Import an icon definition from `lucide-react` and render it through `Icon` from `src/components/ui/icon.tsx`. The wrapper applies the shared size and **1.5px thin-stroke** defaults, inherits the surrounding semantic text color, prevents icons from shrinking in flex layouts, and makes unlabeled icons decorative.

| Size prop | Dimensions | Use |
| --- | --- | --- |
| `sm` | 16px | Dense controls and inline supporting information. |
| `md` | 20px | Default buttons, links, and form affordances. |
| `lg` | 24px | Prominent actions and feature-level visual anchors. |
| `xl` | 32px | Rare, isolated service or status illustration. |

## Rules

- Use the default **1.5px stroke** for the thin-stroke neo-noir aesthetic. Do not use filled or mixed-stroke icon styles.
- Icons inherit `currentColor`. Set a semantic text-color utility on the `Icon` only when it conveys a real status or hierarchy.
- Icons should be monochrome light-gray by default, transitioning to the accent purple (`#8B5CF6`) only on component hover.
- Place an icon before text when it names or reinforces an action; place directional icons after text (for example, a forward arrow). Use an `8px` (`gap-2`) icon/text gap in controls.
- Use an `IconButton` only when the action is universally recognizable and provide its required `label`. Otherwise, pair the icon with visible text.
- An icon must clarify an action, concept, status, or outcome. Do not add icons merely to decorate headings, cards, or every list item.
- Decorative icons should have no label. Meaningful standalone icons require an `aria-label` on `Icon`.

Lucide supports configurable size, color, and stroke width, while the shared wrapper constrains those options to preserve consistency. [Lucide documentation](https://lucide.dev/)
