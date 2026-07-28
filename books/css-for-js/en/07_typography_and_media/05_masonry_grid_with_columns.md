# Masonry-like Layout with Columns

A masonry or waterfall layout packs unequal-height cards into vertical lanes:

![Unequal-height cards packed into lanes](../../images/07_typography_and_media_05_01_a_grid_of_photos_neatly_interlaced.png)

Ordinary Grid aligns items into shared rows, so a tall card can leave empty space beneath shorter neighbors:

![Row-aligned cards leaving large gaps](../../images/07_typography_and_media_05_02_a_grid_of_photos_with_huge_gaps_between_each_row.png)

Multi-column layout can remove those visual gaps without measuring item heights.

## A complete column solution

```html
<ul class="gallery" aria-label="Color studies">
  <li class="card card--tall"><span>One</span></li>
  <li class="card"><span>Two</span></li>
  <li class="card card--short"><span>Three</span></li>
  <li class="card card--tall"><span>Four</span></li>
  <li class="card"><span>Five</span></li>
  <li class="card card--short"><span>Six</span></li>
</ul>
```

```css
.gallery {
  columns: 4 12rem;
  column-gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.card {
  display: grid;
  min-block-size: 12rem;
  margin-block-end: 1rem;
  break-inside: avoid;
  place-items: center;
  border-radius: 0.75rem;
  color: white;
  background: linear-gradient(135deg, hsl(260deg 70% 50%), hsl(320deg 80% 55%));
}

.card--short {
  min-block-size: 8rem;
}

.card--tall {
  min-block-size: 18rem;
}
```

`columns: 4 12rem` sets a maximum count of four and a target width of `12rem`. `column-gap` creates horizontal space, while each card's block-end margin creates vertical space. `break-inside: avoid` asks the browser to keep a card in one column.

## The decisive limitation: order

Multi-column content flows **down each column before moving sideways**:

![Column-major content order](../../images/07_typography_and_media_05_03_a_grid_of_photos_with_arrows_showing_them_going_from_top_to_bottom_in_columns.png)

People often interpret a gallery **across each visual row**:

![Row-major visual interpretation](../../images/07_typography_and_media_05_04_a_grid_of_photos_with_arrows_showing_them_going_from_top_to_bottom_in_columns.png)

The DOM, screen-reader, and keyboard focus sequence remain column-major. If cards are links or represent ranked results, focus can appear to jump vertically in a way that conflicts with the visual scan. Do not rearrange the DOM solely to imitate rows; that would trade one reading-order problem for another and would break the single-column layout.

Column balancing also redistributes existing cards when a new item is appended:

| Expected mental model | Multi-column result |
| --- | --- |
| ![New cards added after the existing layout](../../images/07_typography_and_media_05_05_demonstration_of_new_items_added_to_the_bottom_in_a_3_column_layout.png) | ![Cards redistributed between columns](../../images/07_typography_and_media_05_06_demonstration_of_new_items_added_to_the_right_column_in_a_3_column_layout.png) |

Use the column technique only when:

- items are non-interactive or their sequence is not meaningful;
- rebalancing after insertion is acceptable;
- no item needs to span multiple lanes;
- the single-column DOM order is already correct.

For search results, feeds, dashboards, and keyboard-heavy interfaces, preserve row-major order. A measured JavaScript layout or a framework component can place each item while leaving DOM order intact, but it must recalculate after images, fonts, or container sizes change.

## Native CSS masonry is still evolving

The CSS Working Group is developing a one-dimensional Grid variant, currently called **grid lanes** in the draft:

```css
@supports (display: grid-lanes) {
  .gallery {
    display: grid-lanes;
    grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
    gap: 1rem;
  }
}
```

The syntax and behavior are still part of a working draft and may change. Treat this as progressive experimentation, not a production baseline, and verify the browsers in the project's support policy. The current design and its reading-order considerations are documented in [CSS Grid Layout Level 3](https://www.w3.org/TR/css-grid-3/).

## Choosing the implementation

| Requirement | Appropriate starting point |
| --- | --- |
| Decorative, unordered gallery | Multi-column layout |
| Equal-height cards or aligned rows | CSS Grid |
| Ordered, interactive waterfall | Measured placement or a proven masonry component |
| Experimental environment | Grid lanes behind `@supports` |

The visual shape alone should not choose the layout algorithm. Start with content order and interaction, then select the simplest implementation that preserves both.
