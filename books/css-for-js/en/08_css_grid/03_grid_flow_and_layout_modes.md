# Grid Flow and Layout Modes

`display: grid` changes how an element lays out its direct children:

```css
.container {
  display: grid;
}
```

The element still participates in its parent's layout as a normal block-level box. Inside it, however, in-flow direct children become grid items.

## What changes inside a grid

Grid items are “blockified”: an inline child behaves as a grid-level box for placement. Floats and `clear` no longer move grid items, and `vertical-align` does not align them.

Each ordinary grid item establishes an independent formatting context for its own contents. That containment has practical consequences:

- margins of adjacent grid items do not collapse;
- a grid item's descendants do not automatically join the parent grid;
- an overflowing child can affect the item's intrinsic size and therefore track sizing.

```html
<div class="gallery">
  <article>
    <h2>First card</h2>
    <p>This paragraph is laid out inside the article.</p>
  </article>
  <article>
    <h2>Second card</h2>
    <p>The articles, not their descendants, are gallery grid items.</p>
  </article>
</div>

<style>
  .gallery {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }
</style>
```

Bare text inside a grid container is wrapped in an anonymous grid item. Because there is no element to select, it cannot be placed or styled directly. Prefer wrapping meaningful text in an element.

## Auto-placement

Items without explicit positions use the auto-placement algorithm. Its default flow is row-major: fill each row from inline start to inline end, then create another row.

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-flow: row;
}
```

`grid-auto-flow: column` reverses the main search direction. The grid fills rows in each column and creates implicit columns as necessary; define `grid-template-rows` when you need a predictable number of rows.

```css
.shelf {
  display: grid;
  grid-template-rows: repeat(2, 6rem);
  grid-auto-flow: column;
  grid-auto-columns: 10rem;
}
```

Adding `dense` allows the algorithm to backfill earlier holes:

```css
.mosaic {
  grid-auto-flow: row dense;
}
```

Dense packing can place a later item visually before an earlier one. Use it only when the items' sequence is unimportant, such as decorative tiles—not for steps, messages, search results, or keyboard-operable controls.

## Explicit placement and automatic growth

Explicit and automatic placement can coexist. Position the exceptional items and let the rest flow:

```css
.featured {
  grid-column: span 2;
}
```

If no two-cell opening remains on the current row, the auto-placement cursor advances and creates an implicit row. It does not overlap occupied cells.

## Inspecting the invisible structure

Grid overlays in browser developer tools reveal:

- explicit and implicit line numbers;
- named lines and named areas;
- track sizes and gaps;
- the area occupied by each selected item.

Use the overlay to confirm a mental model, not to replace one. If an item appears in an unexpected place, first determine whether the cause is explicit placement, auto-placement order, a span, or an unintended implicit track.
