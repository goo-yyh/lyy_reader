# Sticky Grids

A sticky sidebar is a coordination problem between Grid and positioned layout. Grid creates the columns; `position: sticky` keeps the sidebar within a scrollport after it reaches an inset.

## The basic pattern

```html
<div class="docs-layout">
  <aside class="table-of-contents">
    <nav aria-label="On this page">…</nav>
  </aside>
  <main>…long document…</main>
</div>
```

```css
.docs-layout {
  display: grid;
  grid-template-columns: minmax(12rem, 16rem) minmax(0, 1fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: start;
}

.table-of-contents {
  position: sticky;
  inset-block-start: 1rem;
  max-block-size: calc(100dvh - 2rem);
  overflow: auto;
}
```

`align-items: start` is important. Grid items stretch in the block axis by default. A sidebar stretched to the height of a long main column has no spare distance in its grid area through which to move. `align-self: start` on the sidebar is an equivalent local fix.

## What sticky is relative to

A sticky box is constrained by its nearest relevant scrolling ancestor and its containing block. Common failure modes are:

- an ancestor has `overflow: auto`, `scroll`, or `hidden`, creating or clipping the relevant scroll area;
- the sticky item is as tall as, or taller than, the scrollport;
- no inset such as `top` or `inset-block-start` is specified;
- a stretched grid item has no movement range;
- the containing block ends before the page does.

When sticky appears broken, inspect ancestors before changing the sticky value.

## A sticky header inside a scrolling panel

```html
<section class="panel">
  <header>Activity</header>
  <ol>
    <li>Build finished</li>
    <li>Review requested</li>
    <li>Deployment approved</li>
  </ol>
</section>
```

```css
.panel {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  max-block-size: 24rem;
  overflow: auto;
}

.panel header {
  position: sticky;
  inset-block-start: 0;
  z-index: 1;
  padding: 0.75rem;
  background: white;
}
```

Here the panel, not the viewport, is the scroll container. A background prevents scrolled content from showing through the sticky header.

## Responsive fallback

```css
@media (width < 48rem) {
  .docs-layout {
    grid-template-columns: 1fr;
  }

  .table-of-contents {
    position: static;
    max-block-size: none;
    overflow: visible;
  }
}
```

On small screens, a sticky navigation block can consume too much of the viewport. Returning it to normal flow is often the clearest design.

## Test the whole movement range

Verify the element:

1. before it reaches the inset;
2. while it is stuck;
3. when the bottom of its containing block approaches;
4. with enlarged text and a shorter viewport;
5. when its own content needs to scroll.

Sticky positioning is not “fixed positioning with a delay”; its start and end constraints both belong to the surrounding layout.
