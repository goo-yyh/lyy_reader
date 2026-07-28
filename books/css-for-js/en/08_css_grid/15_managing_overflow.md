# Managing Overflow

Grid overflow is usually not caused by `fr` failing. It is caused by a minimum-size constraint that prevents a track or item from shrinking.

## Why a flexible track can still overflow

Outside `minmax()`, `1fr` behaves like a flexible maximum with an automatic minimum. That minimum is often influenced by the min-content contribution of items in the track.

```html
<div class="layout">
  <main>
    <pre>an_extremely_long_unbroken_line_of_code...</pre>
  </main>
  <aside>Inspector</aside>
</div>

<style>
  .layout {
    display: grid;
    grid-template-columns: 1fr 16rem;
    gap: 1rem;
  }
</style>
```

The code line's min-content width may force the first track wider than the available space.

## Fix the track minimum

```css
.layout {
  grid-template-columns: minmax(0, 1fr) 16rem;
}
```

`minmax(0, 1fr)` says that the track may shrink to zero before receiving its share of free space. It removes the track-level automatic minimum.

This is a sizing decision, not an instruction to hide content. The wide descendant may now overflow its grid item, so the next step is to assign overflow to the right owner.

## Fix the item minimum

Grid items have `min-width: auto` and `min-height: auto` by default. Under specific conditions, the used automatic minimum is content-based.

```css
.layout > main {
  min-width: 0;
}
```

This tells the grid item that it may become narrower than its contents. In the block axis, a scrolling item in a finite-height grid often needs `min-height: 0`.

```css
.app {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  height: 100dvh;
}

.app main {
  min-height: 0;
  overflow: auto;
}
```

Track and item fixes address different constraints. In a reusable layout, using both can make the intent explicit.

## Move overflow to the content that owns it

```css
.layout pre {
  max-width: 100%;
  overflow-x: auto;
}
```

The code sample is genuinely wider than its reading area, so it should own the horizontal scrollbar. Putting `overflow-x: auto` on the whole page would make unrelated content scroll and conceal the source of the problem.

For text that may wrap, permit breaking instead:

```css
.user-content {
  overflow-wrap: anywhere;
}
```

Choose wrapping or scrolling based on the content. Code, tables, and timelines often need local scrolling; prose and user-generated identifiers can usually wrap.

## A horizontal media shelf

Sometimes overflow is intentional:

```html
<section class="shelf" aria-label="Recent projects">
  <article>Project A</article>
  <article>Project B</article>
  <article>Project C</article>
  <article>Project D</article>
</section>
```

```css
.shelf {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: min(85%, 18rem);
  gap: 1rem;
  overflow-x: auto;
  overscroll-behavior-inline: contain;
  scroll-snap-type: inline proximity;
}

.shelf > * {
  scroll-snap-align: start;
}
```

The shelf owns its overflow, and every auto-created column receives a container-aware fixed track size. This is deliberate horizontal browsing rather than an accidental page blowout.

## Diagnose before patching

When the page is unexpectedly wide:

1. Find the element whose right edge exceeds its containing block.
2. Inspect the grid's computed track sizes.
3. Check for long unbreakable content, replaced elements, fixed widths, and `white-space: nowrap`.
4. Decide whether the track, grid item, or descendant is refusing to shrink.
5. Decide whether the content should wrap, clip, or scroll.

Avoid a global `overflow-x: hidden`. It can hide focus rings, popovers, and the real bug while leaving the sizing constraint untouched.

## A durable two-column pattern

```css
.page {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(12rem, 18rem);
  gap: clamp(1rem, 3vw, 2rem);
}

.page > main,
.page > aside {
  min-width: 0;
}

.page :is(img, svg, iframe) {
  max-width: 100%;
}

.page :is(pre, .data-table-wrapper) {
  overflow-x: auto;
}
```

The pattern defines shrinkable tracks and items, constrains ordinary media, and delegates genuine wide content to local scrollers.
