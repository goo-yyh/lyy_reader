# Reading Flow

Grid can change visual placement without changing DOM order. That power creates an accessibility responsibility: the source must remain meaningful when read linearly.

## Three orders to keep separate

A page can have several relevant sequences:

- **DOM order:** the order of elements in the document.
- **Visual order:** where Grid paints the items.
- **Sequential navigation and reading order:** the sequence used for keyboard focus and linear presentation.

Grid placement and the `order` property affect layout and painting, but the DOM remains the durable source for meaning. Do not use CSS placement to turn a badly ordered document into a logically ordered one.

```html
<main class="article-layout">
  <article>Main story</article>
  <aside>Related stories</aside>
</main>

<style>
  .article-layout {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(14rem, 1fr);
    gap: 2rem;
  }

  @media (width < 42rem) {
    .article-layout {
      grid-template-columns: 1fr;
    }
  }
</style>
```

The DOM expresses the intended reading order: story, then related material. No visual reordering is needed at either size.

## Explicit placement does not rewrite the document

```html
<div class="dashboard">
  <a class="reports" href="/reports">Reports</a>
  <a class="alerts" href="/alerts">Alerts</a>
  <a class="settings" href="/settings">Settings</a>
</div>

<style>
  .dashboard {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }

  .settings {
    grid-area: 1 / 1;
  }
</style>
```

“Settings” is painted in the first cell, but it is still the third link in the DOM. A visual user may see one sequence while a keyboard user encounters another. That mismatch is a strong signal to reorder the markup or redesign the spatial arrangement.

## Dense packing is for order-independent content

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-flow: dense;
}

.gallery .wide {
  grid-column: span 2;
}
```

`dense` backfills holes and can move a later item ahead visually. It is appropriate for decorative image mosaics where every item stands alone. It is inappropriate for ranked results, instructions, conversations, or controls.

## Progressive reading-flow controls

CSS Display Level 4 defines `reading-flow` for cases where the intended linear navigation sequence genuinely depends on a visual grid arrangement:

```css
@supports (reading-flow: grid-rows) {
  .dashboard {
    reading-flow: grid-rows;
  }
}
```

`grid-rows` follows the visual row order; `grid-columns` follows columns; `grid-order` follows order-modified document order. A direct child can join an earlier or later ordinal group with `reading-order`.

```css
@supports (reading-order: -1) {
  .dashboard {
    reading-flow: source-order;
  }

  .dashboard .urgent {
    reading-order: -1;
  }
}
```

Treat these properties as progressive enhancement:

- keep the DOM meaningful without them;
- test keyboard sequence and assistive-technology behavior in target browsers;
- use them for a specific responsive ordering problem, not as a global reset;
- do not confuse reading order with painting order—the properties do not move boxes.

## A practical review

Before shipping a reordered grid:

1. Disable CSS and read the document from top to bottom.
2. Tab through every interactive element without using a pointer.
3. Compare the visible sequence with the focus sequence at each breakpoint.
4. Confirm headings and landmarks form a sensible outline.
5. Prefer changing the DOM when there is one clearly correct logical order.

The safest grid is one whose visual and document orders already agree.
