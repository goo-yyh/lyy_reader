# Reading a Figma Design as a Developer

Figma is a collaborative vector design tool. A developer does not need to become a visual designer to use it effectively; the practical goal is to recover the design's structure, constraints, tokens, states, and assets before writing code.

Toolbars and product plans change. The transferable skill is learning what evidence to extract from the document.

## Start with structure, not coordinates

Select the outer frame and identify:

- the page regions and their reading order;
- repeated components such as buttons, cards, fields, and navigation items;
- nested layout groups;
- fixed, minimum, and maximum dimensions;
- content that grows, wraps, clips, scrolls, or disappears;
- variants for state, size, theme, and viewport.

Do not translate every canvas coordinate into `position: absolute`. A design canvas shows one captured arrangement; production CSS must explain how the layout responds when content, font metrics, language, viewport, or user preferences change.

## Translate common layout concepts

Figma's Auto Layout often maps to Flexbox:

| Design information | Likely CSS responsibility |
| --- | --- |
| Horizontal or vertical flow | `display: flex` and `flex-direction` |
| Space between children | `gap` |
| Padding around children | `padding` |
| Alignment | `align-items` and `justify-content` |
| Hug contents | intrinsic sizing such as `width: fit-content` |
| Fill container | flexible sizing such as `flex: 1` or `width: 100%` |
| Min/max dimensions | `min-*`, `max-*`, and `clamp()` |

This is a starting hypothesis, not a one-to-one compiler. Grid may be clearer for two-dimensional alignment, normal flow may need no layout mode at all, and container queries may express component-level adaptation better than page breakpoints.

## Extract reusable tokens

Record repeated values by role:

- foreground, background, border, accent, success, warning, and danger colors;
- font families, sizes, weights, line heights, and letter spacing;
- spacing steps;
- border widths and radii;
- shadow levels;
- motion duration and easing;
- content widths and breakpoints.

Prefer semantic names such as `--color-text-muted` over names tied to one literal such as `--gray-500`. Before creating a new token, check whether the apparent difference is intentional or only a drawing inconsistency.

## Inspect every state

A single polished frame is not a complete component specification. Look for:

- default, hover, active, focus-visible, disabled, pending, error, and success states;
- empty, loading, partial, long-content, and overflow cases;
- narrow and wide layouts;
- light, dark, and high-contrast themes;
- reduced-motion behavior;
- keyboard and screen-reader semantics that may not be visible on the canvas.

When a state is missing, ask for a product decision rather than silently inventing a permanent rule.

## Typography and content

Verify the actual font family and available weights. A browser may synthesize a missing bold or italic face and produce different metrics from the design. Preserve line height and measure readable line length, but allow text containers to grow.

Test replacements for the sample copy:

- a long name;
- translated text;
- a multi-line error;
- an empty value;
- 200% text zoom.

If the layout breaks, the implementation has exposed a constraint that the static frame did not answer.

## Assets

- Export simple icons and logos as SVG when the artwork is suitable for vector delivery.
- Export photographs and complex artwork in an appropriate raster format and at the sizes the product needs.
- Avoid exporting text as an image.
- Check whether decorative assets should have empty alternative text and whether informative assets need a useful accessible name.
- Optimize files and verify their appearance on light and dark backgrounds.

## Implementation checklist

Before considering the handoff complete, confirm:

1. DOM order remains logical without CSS.
2. Layout rules explain resizing instead of matching one screenshot only.
3. Repeated values use shared tokens.
4. Interactive states are implemented and keyboard-visible.
5. Text survives wrapping, translation, and zoom.
6. Assets are exported in suitable formats and optimized.
7. Color contrast, semantics, focus, and motion preferences are verified independently of the design canvas.

The best implementation is not the one with the smallest visual difference at one viewport. It is the one that preserves the design's intent across real content and user conditions.
