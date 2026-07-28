# Finding Accidental Horizontal Overflow

An unexpected horizontal page scrollbar is evidence that at least one box extends beyond the document's scrollport. Hiding overflow treats the symptom and can make content or focus indicators unreachable.

Common causes include:

- a fixed width or `min-width` larger than the containing block;
- `100vw` inside a page with a classic vertical scrollbar;
- an image, SVG, canvas, iframe, or other replaced element without a responsive maximum;
- an unbreakable URL, identifier, table, or code block;
- Grid tracks using `1fr` where `minmax(0, 1fr)` is required;
- Flex or Grid items retaining their automatic minimum size;
- transforms, negative margins, positioned offsets, shadows, or generated content extending outside the intended area.

## Locate the overflowing box

First reproduce the issue at the exact width and zoom level. In developer tools, inspect the document's scroll width and highlight suspicious elements. This temporary diagnostic rule makes box boundaries visible:

```css
* {
  outline: 1px solid rgb(255 0 0 / 0.25);
}
```

For a large document, run a console check and inspect the reported nodes:

```js
const viewportRight = document.documentElement.clientWidth;

const offenders = [...document.querySelectorAll('*')].filter((element) => {
  const rect = element.getBoundingClientRect();
  return rect.left < 0 || rect.right > viewportRight;
});

console.table(
  offenders.map((element) => ({
    element,
    left: element.getBoundingClientRect().left,
    right: element.getBoundingClientRect().right,
  }))
);
```

Transforms and intentionally off-screen UI may produce false positives. Inspect each result rather than applying a global fix.

## Fix the cause

Useful defensive defaults include:

```css
img,
svg,
video,
canvas {
  max-inline-size: 100%;
  block-size: auto;
}

pre {
  max-inline-size: 100%;
  overflow-x: auto;
}

.grid {
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
}

.flex-child {
  min-inline-size: 0;
}

.user-content {
  overflow-wrap: anywhere;
}
```

Choose the rule that matches the content. A data table or code sample may need its own horizontal scrolling region; ordinary prose should wrap. Images should preserve their intrinsic aspect ratio. Do not apply `overflow-wrap: anywhere` indiscriminately to identifiers that must remain copyable.

After fixing the box, add a regression case at nearby widths, with long translated text, enlarged fonts, and representative user content. Prevention comes from testing the constraint that failed, not from suppressing the page scrollbar.
