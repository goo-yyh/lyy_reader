# Grid Dividers

Dividers should belong to the layout structure, not be duplicated unpredictably on every child. The right technique depends on whether the lines surround every cell, appear only between cells, or include deliberate inset space.

![A grid with borders around its cells](../../images/08_css_grid_10_01_the_same_layout_but_with_borders_around_each_grid_child.png)

## Continuous one-pixel lines

Use the grid container's background as the line color and let a one-pixel gap reveal it:

```html
<section class="stats">
  <article><strong>24</strong><span>Open issues</span></article>
  <article><strong>8</strong><span>In review</span></article>
  <article><strong>19</strong><span>Completed</span></article>
</section>

<style>
  .stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1px;
    padding: 1px;
    background: #9aa0a6;
  }

  .stats article {
    display: grid;
    gap: 0.25rem;
    min-width: 0;
    padding: 1rem;
    background: white;
  }
</style>
```

This produces single-width lines rather than doubled adjacent borders. `padding: 1px` reveals the same color around the outside; omit it when only internal dividers are wanted.

The technique assumes every grid cell has an opaque background. If a child is transparent, the divider color will show through the whole cell.

## Dividers tied to known boundaries

For a deliberate editorial layout, put borders on the items that own a boundary:

```html
<main class="magazine">
  <article class="lead">Lead story</article>
  <article class="analysis">Analysis</article>
  <aside class="briefs">Briefs</aside>
</main>

<style>
  .magazine {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(12rem, 1fr);
    grid-template-areas:
      "lead briefs"
      "analysis briefs";
    gap: 1.5rem 2rem;
  }

  .lead {
    grid-area: lead;
    padding-block-end: 1.5rem;
    border-block-end: 1px solid #777;
  }

  .analysis {
    grid-area: analysis;
  }

  .briefs {
    grid-area: briefs;
    padding-inline-start: 2rem;
    border-inline-start: 1px solid #777;
  }

  @media (width < 44rem) {
    .magazine {
      grid-template-columns: 1fr;
      grid-template-areas:
        "lead"
        "analysis"
        "briefs";
    }

    .briefs {
      padding-block-start: 1.5rem;
      padding-inline-start: 0;
      border-block-start: 1px solid #777;
      border-inline-start: 0;
    }
  }
</style>
```

Logical border and padding properties make the direction explicit and adapt better to writing modes. The media query moves the divider from the inline boundary to the block boundary when the layout stacks.

## Inset dividers

Sometimes a line should stop short of the item's edges:

![An editorial grid with inset dividers](../../images/08_css_grid_10_04_the_same_magazine_layout_but_with_gaps_between_the_inner_borders.png)

A pseudo-element keeps the divider independent from the content box:

```css
.story {
  position: relative;
  padding-block-end: 2rem;
}

.story:not(:last-child)::after {
  content: "";
  position: absolute;
  inset-inline: 1.25rem;
  inset-block-end: 0.75rem;
  block-size: 1px;
  background: #777;
}
```

The pseudo-element is decorative and does not affect track sizing. The item must establish its containing block with `position: relative`.

For a vertical inset divider, swap the logical dimensions:

```css
.column:not(:last-child)::after {
  content: "";
  position: absolute;
  inset-block: 1rem;
  inset-inline-end: -0.75rem;
  inline-size: 1px;
  background: #777;
}
```

## Dynamic collections

Selectors such as `:nth-child(3n)` only match a fixed column count. They become wrong when an auto-fit grid changes track count. For a truly dynamic card grid, prefer:

- the background-and-gap technique, which follows the generated grid automatically;
- a border around each card, when card boundaries are the intended visual language;
- layout metadata from the rendering layer if only specific row/column edges should have lines.

CSS cannot currently select “the item in the last generated column” from Grid geometry alone.

## Checklist

Before choosing a divider strategy, answer:

1. Should there be an outer frame?
2. Should a line span the full track or be inset?
3. Does the number of columns change automatically?
4. Do transparent children need to remain transparent?
5. What happens to the divider when the layout stacks?

Treating dividers as part of the grid's geometry keeps spacing and responsive behavior predictable.
