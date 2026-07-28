# Font Optimization

Font optimization has one goal: deliver the smallest set of faces that preserves the required languages and typography, without delaying readable text.

Optimize in this order:

1. question whether a web font is needed;
2. remove unused families, weights, styles, and axes;
3. deliver WOFF2;
4. subset by real character coverage when the license permits it;
5. preload only the truly critical face;
6. cache immutable files and measure an empty-cache visit.

A system stack has zero font transfer cost and is often the best interface choice.

## Build an explicit inventory

List where each face is used before editing files:

| Face | Pages | First viewport | Required scripts |
| --- | --- | --- | --- |
| Body regular | Most pages | Yes | Latin, Cyrillic |
| Body bold | Most pages | Sometimes | Latin, Cyrillic |
| Display italic | Landing page | No | Latin |

If a requested `500` weight looks indistinguishable from `400`, remove it. If italic appears only in one non-critical component, load it only on routes that render that component. A browser normally fetches only used faces, but a global stylesheet and preload tags can still make discovery and prioritization unnecessarily expensive.

## Subset without losing content

Subsetting removes glyphs and font tables that the product does not need. It can produce large savings, but a missing glyph forces per-character fallback and may be hard to notice.

CSS can divide one family into script-specific files:

```css
@font-face {
  font-family: "Product Sans";
  src: url("/fonts/product-sans-latin.woff2") format("woff2");
  font-weight: 400 700;
  font-display: swap;
  unicode-range: U+0000-00FF;
}

@font-face {
  font-family: "Product Sans";
  src: url("/fonts/product-sans-cyrillic.woff2") format("woff2");
  font-weight: 400 700;
  font-display: swap;
  unicode-range: U+0400-04FF;
}
```

The browser can request only the file whose range intersects page text. The CSS declaration does not generate subsets; a font tool must create files whose actual glyph coverage matches the declared ranges.

Audit more than current copy. Names, addresses, user-generated text, localized punctuation, currency, mathematical symbols, and future translations can all require characters absent from a narrow subset. Keep a complete fallback stack and automated glyph-coverage tests for supported locales.

## Static versus variable files

A variable font can replace several static weights, but it is not automatically smaller:

- two static weights may transfer less than one full variable font;
- many weights and widths may make the variable file cheaper;
- removing unused variable axes can reduce size;
- a variable file can simplify loading consistency and animation.

Compare compressed WOFF2 transfer sizes for the exact faces and subsets the product uses. Do not choose a format from its label alone.

## Preload with restraint

Preload raises discovery priority for a known, immediately used file:

```html
<link
  rel="preload"
  href="/fonts/product-sans-latin.woff2"
  as="font"
  type="font/woff2"
  crossorigin
/>
```

The URL must exactly match the later `@font-face` request. `crossorigin` is required to match the font request's CORS mode, including common same-origin setups.

Preload only a face used in the first viewport. Preloading every weight competes with CSS, scripts, and the largest image, and can download a font that the page never uses. An italic or below-the-fold display face should normally be discovered through CSS when needed.

When fonts are hosted on another origin, a preconnect can reduce connection setup, but it also consumes a socket and should be limited to origins that are certain to be used.

## Cache and serve correctly

Use content-hashed filenames:

```text
product-sans-latin.4f9c2a.woff2
```

They can safely receive a long-lived policy such as `Cache-Control: public, max-age=31536000, immutable`. A new font build gets a new URL, so users never retain an incompatible old file behind updated CSS.

Also verify:

- the response MIME type is suitable for WOFF2;
- cross-origin responses include the required CORS header;
- a CDN varies and caches responses as intended;
- service workers do not return an older font under a new CSS build;
- the content-security policy allows the font origin.

## Measure the result

For each representative page, record:

- number of font requests;
- compressed transfer bytes on an empty cache;
- when fallback text first paints;
- when or whether the preferred font swaps in;
- layout shift caused by the swap;
- cache behavior on a repeat visit.

Test the failure path by blocking every font URL. If text disappears, controls move out of reach, or symbols become meaningless, the delivery strategy is not resilient.

The `@font-face` loading and range behavior is defined in [CSS Fonts](https://www.w3.org/TR/css-fonts-4/).

## Practice: optimize a six-file family

Suppose an application ships regular, medium, semibold, bold, regular italic, and bold italic files globally. Usage inspection shows:

- body copy uses `400`;
- buttons use `600`;
- headings use `700`;
- italic appears only on article routes;
- the first viewport uses only body copy and one heading;
- the product supports English and Chinese.

A sound plan is:

1. remove the unused `500` face;
2. keep `400`, `600`, and `700`, or compare them with a `400 700` variable subset;
3. move italic declarations to the article bundle;
4. create licensed Latin and Chinese subsets with verified punctuation coverage;
5. preload only the first-viewport Latin file when route data confirms it is needed;
6. keep a CJK-capable fallback stack;
7. test both locales with fonts blocked and under network throttling.

Optimization is complete only when bytes fall **and** language coverage, fallback readability, and layout stability remain intact.
