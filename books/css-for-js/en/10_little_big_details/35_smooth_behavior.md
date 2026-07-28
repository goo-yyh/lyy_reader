# Smooth Scrolling

Fragment links already provide reliable in-page navigation:

```html
<a href="#chapter-3">Skip to chapter three</a>

<h2 id="chapter-3">Chapter Three</h2>
```

Activating the link updates the URL fragment and moves the target into view. CSS can make that action continuous rather than instantaneous:

```css
@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}
```

The media query preserves the default instant movement when the user has requested reduced motion. Smooth scrolling is progressive enhancement: navigation still works if the browser does not animate it or if the user agent chooses to ignore the request.

`scroll-behavior` affects programmatic and navigation-triggered scrolling in the relevant scroll container. It does not change the physical response to a wheel, trackpad, touch gesture, or keyboard scrolling. Replacing those native interactions with custom “scroll-jacking” usually reduces control and should be avoided.

## Leave motion timing to the user agent

CSS does not expose duration or easing controls for smooth scrolling. That constraint is useful. Scrolling communicates the spatial relationship between the starting point and destination; it should remain familiar and should not delay access to content.

If a fixed or sticky header covers the target, offset the destination rather than adding JavaScript coordinates:

```css
:where(h2, h3, [id]) {
  scroll-margin-block-start: 5rem;
}
```

Logical `scroll-margin-block-start` works with different writing modes and applies when the element is scrolled into view.

## Scrolling from JavaScript

Use `scrollTo` for coordinates:

```js
const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
).matches;

window.scrollTo({
  top: 0,
  left: 0,
  behavior: reduceMotion ? 'instant' : 'smooth',
});
```

Use `scrollIntoView` when the destination is an element:

```js
const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
).matches;
const target = document.querySelector('#validation-summary');

target?.scrollIntoView({
  block: 'start',
  behavior: reduceMotion ? 'instant' : 'smooth',
});
```

Scrolling and focus are separate. If validation moves the viewport to an error summary, make the summary programmatically focusable and focus it so keyboard and assistive-technology users arrive at the same place:

```html
<div id="validation-summary" tabindex="-1">
  Please correct the highlighted fields.
</div>
```

Call `target.focus({ preventScroll: true })` after scrolling when moving focus is appropriate. Do not move focus merely because content happened to scroll.

## Client-side navigation

Application-wide smooth scrolling can conflict with a router's scroll restoration. A client-side navigation that is meant to restore the top position may animate through a long document, and back/forward restoration can become surprising.

Prefer this order:

1. Keep ordinary fragment links native.
2. Apply CSS smooth behavior only where it improves orientation.
3. Let the router own page-navigation restoration.
4. Use JavaScript for destinations that cannot be represented by a link.
5. Respect reduced motion in every code path.

When JavaScript intercepts a fragment link, it must also preserve URL history, keyboard behavior, focus, and the no-JavaScript fallback. Native anchors plus CSS usually solve the problem with fewer failure modes.
