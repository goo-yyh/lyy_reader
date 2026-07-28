# Horizontal Overflow

Horizontal overflow can be an intentional control—a media rail or wide data table—or a page-level defect that makes content drift off-screen. The two cases need different solutions.

![A horizontally scrolling media rail](../../images/03_rendering_logic_ii_13_01_horizontal_overflow.gif)

## Build an intentional horizontal rail

Keep items on one line with Flexbox and place scrolling on a named, focusable region:

```html
<section
  class="media-rail"
  tabindex="0"
  aria-label="Featured illustrations"
>
  <figure class="media-card">
    <img src="/images/illustration-1.jpg" alt="Mountain at sunrise">
    <figcaption>Sunrise</figcaption>
  </figure>
  <figure class="media-card">
    <img src="/images/illustration-2.jpg" alt="Forest path">
    <figcaption>Forest</figcaption>
  </figure>
  <figure class="media-card">
    <img src="/images/illustration-3.jpg" alt="Waves near a cliff">
    <figcaption>Coast</figcaption>
  </figure>
</section>
```

```css
.media-rail {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding: 8px;
  scroll-snap-type: inline proximity;
  overscroll-behavior-inline: contain;
}

.media-card {
  flex: 0 0 min(18rem, 80%);
  margin: 0;
  scroll-snap-align: start;
}

.media-card img {
  display: block;
  width: 100%;
  height: auto;
}

.media-rail:focus-visible {
  outline: 3px solid royalblue;
  outline-offset: 2px;
}
```

`flex: 0 0 ...` prevents the cards from shrinking into one viewport. `overflow-x: auto` exposes the extra inline space through scrolling. Scroll snapping is an enhancement, not a substitute for normal scrolling.

If controls inside the rail already provide keyboard access, an extra `tabindex` may be unnecessary. Test actual keyboard and assistive-technology behavior rather than adding focus stops mechanically.

For a wide data table, keep real table markup and wrap it:

```html
<div class="table-scroller" tabindex="0" aria-label="Quarterly revenue">
  <table>
    <!-- caption, headings, and data cells -->
  </table>
</div>
```

```css
.table-scroller {
  max-width: 100%;
  overflow-x: auto;
}
```

## Inline content and `white-space`

Inline or inline-block items normally wrap. `white-space: nowrap` can keep them on one line:

```css
.tag-strip {
  overflow-x: auto;
  white-space: nowrap;
}

.tag-strip > * {
  display: inline-block;
}
```

Use it only when a single line is part of the interface. Applying `nowrap` to ordinary prose creates avoidable overflow and harms zoomed or narrow layouts.

## Common accidental causes

### `100vw` inside a page with a vertical scrollbar

Viewport units can include the scrollbar gutter, making a child slightly wider than the document's content area:

```css
.page-section {
  width: 100%;
  /* Prefer this to width: 100vw for ordinary page sections. */
}
```

### Unbreakable content

```css
.user-content {
  overflow-wrap: anywhere;
}

pre {
  max-width: 100%;
  overflow-x: auto;
}
```

URLs, hashes, and code should wrap or get their own intentional scroller.

### Intrinsic media or fixed dimensions

```css
img,
video,
svg {
  max-width: 100%;
  height: auto;
}

.legacy-widget {
  width: min(40rem, 100%);
}
```

### Flex and Grid minimum sizes

Flex and Grid items can refuse to shrink below their content's automatic minimum:

```css
.main-column {
  min-width: 0;
}

.layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 18rem;
}
```

### Offsets, transforms, and negative margins

Decorations shifted outside a box can enlarge scrollable overflow. Clip the specific decorative component with `overflow: clip`, or keep the transformed decoration inside a deliberate clipping wrapper. Do not hide the whole document's overflow before locating the source.

## Find the offender

Run this in DevTools to list elements whose visual rectangles extend beyond the document's inline viewport:

```js
const viewportWidth = document.documentElement.clientWidth;

const offenders = [...document.querySelectorAll('body *')]
  .filter((element) => {
    const rect = element.getBoundingClientRect();
    return rect.left < -0.5 || rect.right > viewportWidth + 0.5;
  })
  .map((element) => ({
    element,
    rect: element.getBoundingClientRect(),
  }));

console.table(offenders);
```

The list can include legitimate descendants of an intentional horizontal scroller. Work from outer offenders inward and inspect computed width, minimum size, transforms, and margins.

Avoid this as a first-line “fix”:

```css
html,
body {
  overflow-x: hidden;
}
```

It conceals the symptom, can clip focus indicators or essential content, creates scrolling side effects, and makes the real defect harder to find.

## Verification

Test at narrow widths, 200% text zoom, long localized strings, and with persistent scrollbars enabled. Confirm that:

- intentional rails can be reached and operated;
- ordinary page content never requires sideways scrolling;
- focus indicators are not clipped;
- all information remains available without precise pointer gestures.
