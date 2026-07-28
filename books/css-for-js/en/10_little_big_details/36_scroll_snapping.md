# Scroll Snapping

CSS Scroll Snap lets a scroll container settle at meaningful child positions after a user scrolls. It is useful for image galleries, paged panels, timelines, and other sequences where partially aligned content is hard to read.

## Define the container and destinations

```html
<section class="gallery" aria-label="Featured photographs">
  <figure class="gallery__item">…</figure>
  <figure class="gallery__item">…</figure>
  <figure class="gallery__item">…</figure>
</section>
```

```css
.gallery {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: min(85%, 30rem);
  gap: 1rem;
  overflow-x: auto;
  overscroll-behavior-inline: contain;
  scroll-snap-type: x proximity;
  scroll-padding-inline: 1rem;
  padding-inline: 1rem;
}

.gallery__item {
  scroll-snap-align: start;
}
```

`scroll-snap-type` establishes the snap axis and strictness:

- `x`, `y`, or `both` selects an axis.
- `proximity` snaps when a destination is reasonably close.
- `mandatory` requires the container to settle at a snap position.

`scroll-snap-align` chooses which child edge or center aligns with the container's snapport. `scroll-padding` reserves space inside that snapport, which is useful for container padding or an overlaid control.

## Choose strictness carefully

`mandatory` can feel precise for one-screen slides:

```css
.story-pages {
  block-size: 100dvh;
  overflow-y: auto;
  scroll-snap-type: y mandatory;
}

.story-pages > section {
  min-block-size: 100dvh;
  scroll-snap-align: start;
}
```

But a mandatory snap point can make the middle of a child difficult to reach when that child is taller than the scrollport. Use it only when every item and content state has been tested. `proximity` is a safer default for variable content because the user can stop between destinations.

Do not use snapping to prevent ordinary scrolling or force someone through a sequence. Native scrolling should remain reversible and predictable.

## Offsets and nested content

Individual items can add a destination margin:

```css
.gallery__item {
  scroll-snap-align: start;
  scroll-margin-inline: 0.5rem;
}
```

For a horizontal sequence, prevent items from shrinking and make overflow explicit. For nested vertical content, confirm that wheel and touch gestures reach the intended scroller; `overscroll-behavior` can contain boundary propagation, but excessive containment may make navigation feel trapped.

## Interaction and accessibility

Scroll snap supplies alignment, not carousel semantics or controls.

- Keep DOM order equal to visual and reading order.
- Provide descriptive content and an accessible name for the region.
- Ensure keyboard users can reach interactive items.
- Add previous/next buttons when discovering or traversing off-screen items would otherwise be difficult.
- Keep focus visible; focusing an off-screen child should bring it into view.
- Do not auto-advance essential content.
- Test zoom, long translations, large text, touch, trackpad, wheel, and keyboard input.

If controls call `scrollIntoView()`, avoid forcing smooth motion for users who request reduced motion:

```js
const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
).matches;

target.scrollIntoView({
  inline: 'start',
  block: 'nearest',
  behavior: reduceMotion ? 'instant' : 'smooth',
});
```

Scroll snapping still applies when the programmatic scroll settles. The control should also expose the current item through text, state, or position—not through motion alone.

## Debugging

If snapping does not occur, verify:

1. The intended element actually scrolls and has overflow.
2. `scroll-snap-type` is on that scroll container.
3. Children define `scroll-snap-align`.
4. Items are large and separated enough to create distinct positions.
5. An ancestor or nested scroller is not receiving the gesture instead.
6. Dynamic content did not change sizes after the snap position was chosen.

The browser controls the exact physics. CSS defines eligible destinations and strictness; it does not provide a custom momentum curve.
