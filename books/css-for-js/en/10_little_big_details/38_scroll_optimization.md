# Stable and Efficient Scrolling

Good scrolling is mostly the result of stable layout, predictable destinations, and minimal work on the main thread.

## Keep anchored content visible

Fragment navigation and `scrollIntoView()` normally align the target with the scroll container's start edge. A sticky header can cover it. Add a logical scroll margin to the destination:

```css
:where(h2, h3, [id]) {
  scroll-margin-block-start: var(--header-height, 5rem);
}
```

Use a value that includes both the header and a comfortable visual gap. Apply it to actual destinations, not every element with no possibility of being targeted.

## Reserve the scrollbar gutter

On systems with classic scrollbars, content can become narrower when a vertical scrollbar first appears. Reserve that space on the page's scrolling box:

```css
html {
  scrollbar-gutter: stable;
}
```

`stable both-edges` reserves matching gutters on both inline edges when symmetrical layout matters:

```css
.centered-panel {
  overflow: auto;
  scrollbar-gutter: stable both-edges;
}
```

Overlay scrollbars may not consume layout space, so the visible result varies by operating system and user settings. Test both overlay and classic scrollbar modes.

Older code often uses `overflow-y: scroll` to force a permanent scrollbar. That fallback can be visually noisy and can alter which element acts as a scroll container. Prefer `scrollbar-gutter`, and apply it to each important nested scroll container because it is not inherited.

## Prevent layout shifts

Cumulative Layout Shift (CLS) captures unexpected movement while a page is being used. A shift is more than a score problem: it can make someone lose their reading position or activate the wrong control.

Reserve media space using intrinsic dimensions:

```html
<img
  src="/photos/harbor.webp"
  alt="Boats in a harbor at sunset"
  width="1600"
  height="900"
>
```

The browser derives an aspect ratio from `width` and `height`, while CSS can still make the image fluid:

```css
img {
  display: block;
  max-inline-size: 100%;
  block-size: auto;
}
```

For generated or remote media, store the dimensions with the URL. If the final ratio is unknown, reserve a deliberate placeholder:

```css
.chart-slot {
  min-block-size: 18rem;
}
```

Other common causes of movement include:

- Fonts whose fallback and final metrics differ.
- Ads, banners, or errors inserted above existing content.
- Animations that change layout properties instead of using transforms.
- Components that render without a stable loading or empty state.

Do not hide an entire page until every request finishes merely to reduce shifts. Stream useful content when possible, but give each arriving region an appropriate reserved size.

## Preserve the reading position

Browsers use scroll anchoring to keep the visible content stable when material above it changes. Usually this should remain enabled. If a specialized container needs to opt out, do so narrowly:

```css
.live-log {
  overflow-anchor: none;
}
```

Disabling anchoring globally makes async insertions more disruptive. A live log or chat may instead manage its own “follow the newest item” behavior, while ordinary articles should retain the browser default.

## Avoid scroll-handler bottlenecks

Scroll events can fire frequently. Prefer CSS for visual effects and `IntersectionObserver` for visibility thresholds. If JavaScript must react to scrolling:

- Keep the handler small.
- Schedule visual reads and writes with `requestAnimationFrame`.
- Avoid alternating layout reads and writes in a loop.
- Use a passive listener when the handler never calls `preventDefault()`.
- Measure in performance tools on representative devices.

```js
let framePending = false;

window.addEventListener(
  'scroll',
  () => {
    if (framePending) return;
    framePending = true;

    requestAnimationFrame(() => {
      document.documentElement.dataset.scrolled =
        window.scrollY > 0 ? 'true' : 'false';
      framePending = false;
    });
  },
  { passive: true },
);
```

The best optimization is still to avoid per-frame JavaScript when a sticky element, scroll snap, container query, or intersection observer can express the behavior directly.
