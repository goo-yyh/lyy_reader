# Text Rendering

Identical HTML and CSS do not guarantee pixel-identical text. The selected font files, shaping engine, operating system, display density, zoom level, and rasterizer can all affect the result.

These captures show the same article in two macOS browsers:

| Safari | Chrome |
| --- | --- |
| ![Article rendered in Safari](../../images/07_typography_and_media_02_01_a_screenshot_of_a_wikipedia_article_taken_on_a_macos_computer_running_safari.png) | ![Article rendered in Chrome](../../images/07_typography_and_media_02_02_a_screenshot_of_a_wikipedia_article_taken_on_a_macos_computer_running_chrome.png) |

At normal size the difference is subtle. Magnification reveals small changes in glyph spacing and pixel coverage:

| Chrome | Safari |
| --- | --- |
| ![Magnified text in Chrome](../../images/07_typography_and_media_02_03_a_zoomed_in_screenshot_showing_a_chunk_of_text_in_chrome.png) | ![Magnified text in Safari](../../images/07_typography_and_media_02_04_a_zoomed_in_screenshot_showing_a_chunk_of_text_in_safari.png) |

## The rendering pipeline

A useful mental model separates text rendering into stages:

1. **Font matching** chooses a face for each character from the `font-family`, weight, style, and stretch requests.
2. **Shaping** turns Unicode characters into positioned glyphs. It applies script rules, kerning, ligatures, and variation axes.
3. **Line layout** determines line boxes and wrap opportunities.
4. **Rasterization** converts vector outlines into screen pixels, including hinting and anti-aliasing.
5. **Compositing** paints those pixels with color, opacity, transforms, and the rest of the page.

A fallback glyph can come from a different family even inside one word. This is common when the primary font lacks emoji, mathematical symbols, or characters from another writing system.

## Kerning, ligatures, and tracking

Kerning is font data that adjusts the space between particular glyph pairs, such as `A` and `V`. It is not the same as tracking: `letter-spacing` adds a general spacing adjustment across the text.

```css
.body-copy {
  font-kerning: normal;
  font-variant-ligatures: common-ligatures;
}

.all-caps-label {
  letter-spacing: 0.06em;
}

.measurement-sample {
  font-kerning: none;
  font-variant-ligatures: none;
}
```

`font-kerning: normal` asks the browser to use the font's kerning information. `none` is useful for a controlled measurement or a deliberate display treatment, but normally makes body text worse. Use `letter-spacing` sparingly: large positive or negative values can reduce readability and can damage joined scripts.

Prefer high-level properties such as `font-kerning` and `font-variant-ligatures` over raw `font-feature-settings`; the high-level properties cascade independently and express intent more clearly. The detailed behavior is defined in [CSS Fonts](https://www.w3.org/TR/css-fonts-4/).

## Rasterization and anti-aliasing

Most web fonts store vector outlines. Before display, those outlines must be mapped onto a finite pixel grid. Hinting can align important strokes to that grid, while anti-aliasing uses partially covered pixels to soften jagged edges.

| No hinting | With hinting |
| --- | --- |
| ![Basic anti-aliasing](../../images/07_typography_and_media_02_08_wiki_no_hinting.png) | ![Anti-aliasing with font hinting](../../images/07_typography_and_media_02_09_wiki_hinting.png) |

The rasterizer is partly platform-controlled. Two users can therefore receive the same font and line breaks but see different stroke weight or edge treatment. Screenshots should be compared on the same operating system, browser version, device-pixel ratio, and zoom level; cross-platform one-pixel differences are not automatically CSS bugs.

## Do not normalize font smoothing

`-webkit-font-smoothing` and `-moz-osx-font-smoothing` are non-standard, platform-specific controls. They do not provide a portable way to make all browsers render text alike, and a global override can make a typeface thinner than its designer intended.

Avoid rules such as:

```css
/* Do not use this as a cross-platform reset. */
* {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

Choose a well-made font, request a real weight, and test contrast and readability instead. Never use a lighter weight merely to imitate another platform's rasterization.

## Debugging unexpected text

When text does not match the design:

1. Inspect the **rendered font**, not only the computed `font-family`.
2. Confirm that the requested weight and style exist; otherwise the browser may synthesize them.
3. Wait for `document.fonts.ready` before taking deterministic screenshots.
4. Check zoom, device-pixel ratio, transforms, and fractional widths.
5. Compare line boxes and glyph metrics before comparing edge pixels.

This check distinguishes a loaded face from a fallback:

```js
await document.fonts.ready;

const loaded = document.fonts.check('700 1rem "Brand Sans"');
console.log({ loaded });
```

Visual consistency is a range, not a promise of identical pixels. The reliable contract is readable text, correct hierarchy, stable layout, and an appropriate fallback when the preferred font is unavailable.
