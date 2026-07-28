# Font Loading Experience

A web font usually arrives after HTML and CSS. The page needs an explicit policy for the interval between the first request for a face and the moment that face becomes usable.

Two visible effects are common:

- **FOIT**: text is temporarily invisible while the font is in its block period;
- **FOUT**: fallback text appears first and is later replaced by the web font.

Fast visible fallback is generally safer than hiding meaningful text.

## The font display timeline

Each face moves through three conceptual periods:

1. **Block period** — an invisible fallback may be used while waiting.
2. **Swap period** — visible fallback is used and can be replaced when the face arrives.
3. **Failure period** — the fallback remains for that page view.

`font-display` selects a policy for those periods:

| Value | Initial behavior | Later swap | Typical use |
| --- | --- | --- | --- |
| `auto` | User-agent policy | User-agent policy | Accepting the browser default |
| `block` | Relatively long invisible period | Indefinitely | Rare cases where the exact face is required for a small text fragment |
| `swap` | Almost immediate fallback | Indefinitely | Important content where the face should replace fallback whenever ready |
| `fallback` | Very short invisible period | Short opportunity | A compromise that avoids a very late change |
| `optional` | Very short invisible period | Usually no later replacement | A decorative enhancement that can be skipped |

Durations are user-agent decisions; specification recommendations are not stopwatch guarantees. Browsers can also adapt policy to the connection or user preference.

```css
@font-face {
  font-family: "Interface Sans";
  src: url("/fonts/interface-sans.woff2") format("woff2");
  font-weight: 400 700;
  font-style: normal;
  font-display: swap;
}
```

Use `block` very rarely. A font should not make navigation labels, form instructions, or article text disappear. Icon fonts are not a good justification either; SVG icons avoid exposing unrelated fallback letters.

`optional` is appropriate when consistency within a page view matters more than using the font on the first visit. The browser may continue fetching and cache the file, but it does not have to swap that face into the current page.

The normative model is in [CSS Fonts](https://www.w3.org/TR/css-fonts-4/#font-display-desc).

## Reduce movement with a compatible fallback

A swap is disruptive when the fallback and web font have different glyph widths or vertical metrics. It can move buttons, change line breaks, and push content below the fold.

Start with the closest practical installed family. Then, if measurement shows a meaningful layout shift, define a named fallback face with measured metric overrides:

```css
@font-face {
  font-family: "Interface Fallback";
  src: local("Arial");
  size-adjust: 101.5%;
  ascent-override: 92%;
  descent-override: 24%;
  line-gap-override: 0%;
}

body {
  font-family: "Interface Sans", "Interface Fallback", sans-serif;
}
```

The descriptors do different jobs:

- `size-adjust` scales glyph outlines and metrics;
- `ascent-override` changes space above the baseline;
- `descent-override` changes space below the baseline;
- `line-gap-override` replaces the font's line-gap metric.

The numbers above are illustrative, not universal. Derive values from the exact web and fallback font versions, then test multiple strings, scripts, weights, and sizes. A match tuned to one heading can make body text worse.

Metric overrides reduce layout movement; they do not make the fallback visually identical. Preserve a unitless `line-height` and enough component space for either face.

## Avoid family inconsistency

When regular, bold, and italic are separate files, one face may arrive while another misses a `fallback` swap window. The page can temporarily or permanently mix families.

Reduce the risk by:

- requesting only faces actually used above the fold;
- keeping related files similarly optimized and cached;
- using `swap` when late replacement is preferable to mixed families;
- using a single variable font when its total transfer cost is favorable;
- never depending on synthetic bold or italic as an accidental fallback.

## Testing the experience

Test an empty cache, not only a warm development session:

1. throttle the network and disable cache;
2. record the first paint and the font response time;
3. observe whether text is invisible, swaps, or never changes;
4. measure layout shift around headings, navigation, and controls;
5. block the font request and verify that the entire page remains usable;
6. repeat with increased text size and translated content.

Wait for fonts only when an operation truly depends on their metrics, such as a deterministic visual capture:

```js
await document.fonts.ready;
```

Do not hold the entire application behind this promise. Content should render with the fallback while fonts load.

## A practical policy

For many products:

```css
/* Important brand/body face: visible fallback, then replace. */
@font-face {
  font-family: "Product Sans";
  src: url("/fonts/product-sans.woff2") format("woff2");
  font-weight: 400 700;
  font-display: swap;
}

/* Decorative display face: skip if it is not immediately available. */
@font-face {
  font-family: "Display Flourish";
  src: url("/fonts/display-flourish.woff2") format("woff2");
  font-weight: 400;
  font-display: optional;
}
```

The correct choice follows content priority:

- How harmful is invisible text?
- How harmful is a late visual change?
- Is this face required for meaning or only for identity?
- Can a system font provide a good first render?

Optimize for a readable first paint and a stable page, not for the preferred font appearing at any cost.
