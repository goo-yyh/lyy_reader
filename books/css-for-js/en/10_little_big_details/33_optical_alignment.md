# Optical Alignment

Mathematical centering aligns boxes. Optical alignment adjusts the visible shapes inside those boxes so the result **appears** balanced.

A heading can have equal padding on every side while its letters look too low:

![Equal CSS measurements around a heading do not look visually equal](../../images/10_little_big_details_33_01_the_results_above_showing_the_measurements.png)

Text layout uses font metrics and line boxes, not the exact painted outline of the current letters:

![The line box contains space above and below the visible glyphs](../../images/10_little_big_details_33_02_the_results_above_showing_the_measurements.png)

The line box must leave room for ascenders, descenders, accents, and other glyphs that may not appear in this particular string. `line-height` can add more leading. The visible “ink” therefore rarely sits at the geometric center of its CSS box.

## Match the real typography first

Before making optical corrections, eliminate accidental differences:

- Load the same font file and weight used by the design.
- Match font size, line height, letter spacing, and variation axes.
- Confirm that the web font has loaded rather than measuring a fallback.
- Compare at the intended zoom and device pixel ratio.
- Inspect SVG `viewBox` whitespace and icon glyph side bearings.

Design software and browsers can use different text boxes and rasterization, so identical numeric padding does not guarantee identical visible spacing. Treat the design measurement as a starting constraint, then evaluate the rendered result.

## Keep the spacing system

Design tokens should still define the primary rhythm:

```css
:root {
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
}

.badge {
  padding-block: var(--space-2);
  padding-inline: var(--space-3);
}
```

If a repeated component needs a small correction, encode that correction with the component and document its purpose:

```css
.badge__label {
  position: relative;
  inset-block-start: -0.04em;
}
```

This preserves the shared spacing scale while acknowledging that visible glyphs are not symmetrical. Avoid scattering unexplained `1px` adjustments across individual instances.

## Choose layout or visual movement intentionally

A margin changes layout and affects neighboring elements. A transform or the `translate` longhand moves only the painted result:

```css
.optical-shift {
  translate:
    var(--optical-x, 0)
    var(--optical-y, 0);
}

.notification-count {
  --optical-y: -0.04em;
}
```

Use a layout adjustment when the surrounding space is genuinely wrong. Use a visual shift for tiny ink-level corrections where the layout box should stay fixed. Neither technique changes reading order or semantics.

For icons beside text, align a stable wrapper and correct the artwork inside it:

```css
.label-with-icon {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

.label-with-icon svg {
  inline-size: 1em;
  block-size: 1em;
  translate: 0 -0.04em;
}
```

First fix an incorrect SVG `viewBox`; a translation should not compensate for avoidable whitespace in every use.

## Trimming text boxes

CSS includes emerging properties that trim line-box space to selected font metrics:

```css
@supports (text-box-trim: trim-both) {
  .display-heading {
    text-box-trim: trim-both;
    text-box-edge: cap alphabetic;
  }
}
```

`cap` uses the font's cap-height edge at the start, while `alphabetic` uses the alphabetic baseline edge at the end. Font data and writing system still matter, and support must be tested for the product's target browsers. Keep the untrimmed layout usable as the fallback.

## A review checklist

Check optical alignment with real content, not only “Hello”:

- Uppercase, lowercase, numbers, punctuation, and descenders.
- Localized strings and different scripts.
- The smallest and largest supported font sizes.
- One-line and wrapped labels.
- Icons with different silhouettes.
- Focus outlines and hit targets after any visual shift.

Optical alignment is not a pursuit of screenshot-perfect coordinates. It is a controlled exception used when font or artwork geometry makes a reusable component look consistently unbalanced.
