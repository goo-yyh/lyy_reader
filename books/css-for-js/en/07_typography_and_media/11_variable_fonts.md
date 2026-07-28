# Variable Fonts

A static font file represents one face. A variable font stores a design space whose **axes** can produce many related faces from one file.

Weight is the most familiar axis:

![Recursive at a heavy weight](../../images/07_typography_and_media_11_01_recursive_thick.png)

![Recursive at a light weight](../../images/07_typography_and_media_11_02_recursive_thin.png)

The outlines are interpolated by the font; the browser is not simply adding or removing pixels.

## Registered axes

Five common axes have standardized four-character tags:

| Tag | Meaning | Prefer this CSS |
| --- | --- | --- |
| `wght` | Weight | `font-weight` |
| `wdth` | Width | `font-stretch` |
| `slnt` | Slant angle | `font-style: oblique` |
| `ital` | Italic switch | `font-style: italic` |
| `opsz` | Optical size | `font-optical-sizing` |

Use the high-level property whenever one exists:

```css
.headline {
  font-weight: 725;
  font-stretch: 92%;
  font-style: normal;
  font-optical-sizing: auto;
}
```

High-level properties express intent, cascade independently, and participate in font matching. `font-variation-settings` is a low-level escape hatch, primarily for custom axes.

## Declaring a variable face

Describe the ranges the file actually supports:

```css
@font-face {
  font-family: "Recursive Variable";
  src: url("/fonts/recursive-variable.woff2") format("woff2");
  font-weight: 300 1000;
  font-style: normal;
  font-display: swap;
}

body {
  font-family: "Recursive Variable", system-ui, sans-serif;
}
```

The range lets a request such as `font-weight: 640` match this face. Do not claim `100 900` merely because those are common limits; inspect the font's metadata and use its real range.

Normal and italic variation spaces can live in one file or separate files. Declare what the asset contains:

```css
@font-face {
  font-family: "Literata Variable";
  src: url("/fonts/literata-italic-variable.woff2") format("woff2");
  font-weight: 200 900;
  font-style: italic;
  font-display: swap;
}
```

## Custom axes

Font designers can define axes such as casualness, grade, or monospace proportion. Their tags and ranges are font-specific:

![Five controls for a variable font](../../images/07_typography_and_media_11_03_screenshot_of_sliders_showing_the_5_axes_that_this_font_supports.png)

```css
.friendly {
  font-variation-settings:
    "CASL" 0.9,
    "MONO" 0;
}
```

Each tag is a quoted, case-sensitive four-character string. A value outside the font's range is clamped or otherwise resolved by the font implementation, so read the font metadata rather than guessing.

`font-variation-settings` is a single list. A later declaration replaces the whole list; it does not change only one axis:

```css
.label {
  --casual: 0;
  --mono: 0;
  font-variation-settings:
    "CASL" var(--casual),
    "MONO" var(--mono);
}

.label--friendly {
  --casual: 1;
}

.label--code {
  --mono: 1;
}
```

When descendants change these variables, apply the settings declaration on those descendants as well; inherited computed values do not re-evaluate against a child's custom properties:

```css
.variable-scope,
.variable-scope :where(*) {
  font-variation-settings:
    "CASL" var(--casual, 0),
    "MONO" var(--mono, 0);
}
```

## Optical sizing and grade

With `font-optical-sizing: auto`, a font that includes an `opsz` axis can adapt details for the used font size. Small text may gain sturdier strokes and spacing, while display text can use finer detail.

A custom grade axis often changes stroke weight with less effect on glyph width than `wght`. It can strengthen text in a dark theme without causing as much reflow—but only if that font defines such an axis. Grade is not a universal replacement for weight.

## Animation and interaction

Variable axes can interpolate smoothly:

```css
.button {
  font-weight: 550;
  transition: font-weight 160ms ease;
}

.button:hover,
.button:focus-visible {
  font-weight: 700;
}

@media (prefers-reduced-motion: reduce) {
  .button {
    transition: none;
  }
}
```

Changing weight or width can change text measurements and nearby layout. Reserve large axis animation for short display text, keep controls large enough for every state, and honor reduced-motion preferences.

## File-size trade-offs

One variable file is often more efficient than many static faces, but not always. Compare:

- the variable file with unused axes removed;
- the exact static weights and styles used by the product;
- language subsets of both choices;
- cache reuse across routes.

A variable font improves flexibility and can prevent separate faces from loading at different times. It should still earn its transfer cost.

The axis model and precedence rules are defined in [CSS Fonts](https://www.w3.org/TR/css-fonts-4/#font-rend-props).

## Practice: an expressive footer

Transform a plain footer into a clearer hierarchy using one variable face:

| Starting point | Target |
| --- | --- |
| ![Plain dark footer](../../images/07_typography_and_media_11_04_a_dark_site_footer_with_white_text.png) | ![Footer with varied weight and style](../../images/07_typography_and_media_11_05_a_dark_site_footer_with_tweaks_to_a_lot_of_the_font_weights_colors_and_styles.png) |

```html
<footer class="site-footer">
  <section>
    <h2>Build thoughtfully.</h2>
    <p>Interfaces should remain useful when optional polish disappears.</p>
  </section>

  <nav aria-label="Footer">
    <a href="/principles">Principles</a>
    <a href="/patterns">Patterns</a>
    <a href="/about">About</a>
  </nav>
</footer>
```

```css
@font-face {
  font-family: "Recursive Variable";
  src: url("/fonts/recursive-variable.woff2") format("woff2");
  font-weight: 300 1000;
  font-display: swap;
}

.site-footer {
  --casual: 0;
  --mono: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: space-between;
  padding: clamp(2rem, 8vw, 6rem);
  color: hsl(270deg 25% 96%);
  background: hsl(270deg 25% 12%);
  font-family: "Recursive Variable", system-ui, sans-serif;
}

.site-footer,
.site-footer :where(*) {
  font-variation-settings:
    "CASL" var(--casual),
    "MONO" var(--mono);
}

.site-footer h2 {
  --casual: 1;
  max-inline-size: 12ch;
  margin: 0;
  font-size: clamp(2rem, 5vw, 4rem);
  font-weight: 850;
  line-height: 0.95;
}

.site-footer nav {
  --mono: 1;
  display: grid;
  align-content: start;
  gap: 0.75rem;
  font-weight: 575;
}

.site-footer a {
  color: inherit;
}
```
