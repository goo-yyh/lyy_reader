# Full-Bleed Layouts

Long-form content is easier to read in a narrow column, but images, diagrams, and callouts sometimes need more room.

![An article constrained to one readable column](../../images/08_css_grid_14_01_a_blog_layout_with_a_single_large_column.png)

![An article with selected elements extending wider](../../images/08_css_grid_14_02_a_blog_layout_with_a_single_large_column.png)

Instead of adding independent widths and margins to every exception, define shared content and full-bleed boundaries once.

## The four-line article grid

```html
<article class="article">
  <h1>Designing with constraints</h1>
  <p>Ordinary paragraphs use the readable content measure.</p>
  <figure class="full-bleed">
    <img src="diagram.png" alt="A system diagram" />
    <figcaption>The diagram uses the available page width.</figcaption>
  </figure>
  <p>The next paragraph returns to the content measure.</p>
</article>
```

```css
.article {
  --gutter: clamp(1rem, 4vw, 3rem);
  --measure: 42rem;

  display: grid;
  grid-template-columns:
    [full-start] minmax(var(--gutter), 1fr)
    [content-start] minmax(0, var(--measure))
    [content-end] minmax(var(--gutter), 1fr)
    [full-end];
}

.article > * {
  grid-column: content-start / content-end;
}

.article > .full-bleed {
  grid-column: full-start / full-end;
}

.article img {
  display: block;
  max-width: 100%;
  height: auto;
}
```

The two outer tracks split extra space equally and never become smaller than the responsive gutter. The middle track grows up to the reading measure and can shrink to zero when necessary.

Using named lines turns the placement into meaning: ordinary children use `content`, while selected children use `full`.

## Viewport edge or container edge?

This pattern bleeds to the edges of `.article`, not automatically to the viewport. That is usually desirable because the article may live inside an application shell.

If a section truly needs the viewport width, treat that as a separate constraint:

```css
.viewport-bleed {
  position: relative;
  inset-inline-start: 50%;
  width: 100vw;
  margin-inline-start: -50vw;
}
```

Viewport units can include scrollbar space in some environments and may create horizontal overflow. Prefer the shared Grid pattern whenever the intended boundary is a known container.

## A wider breakout tier

A layout can define a middle “wide” range between content and full:

```css
.article {
  display: grid;
  grid-template-columns:
    [full-start] minmax(1rem, 1fr)
    [wide-start] minmax(0, 8rem)
    [content-start] minmax(0, 42rem)
    [content-end] minmax(0, 8rem)
    [wide-end] minmax(1rem, 1fr)
    [full-end];
}

.article > * {
  grid-column: content;
}

.article > .wide {
  grid-column: wide;
}

.article > .full-bleed {
  grid-column: full;
}
```

When a start and end line share the same base name, `grid-column: content`, `wide`, or `full` uses the generated pair.

## Gutters and narrow screens

![A narrow article without sufficient gutter](../../images/08_css_grid_14_03_screenshot_from_a_smaller_window_with_no_padding.png)

![A narrow article with a readable gutter](../../images/08_css_grid_14_04_screenshot_from_a_smaller_window_with_padding.png)

The gutters are tracks, so full-bleed children cross them. If an image should be wider than text but still retain page padding, use the `wide` tier instead of `full`.

You can also let a full-bleed wrapper reach the edge while padding its caption:

```css
.full-bleed figcaption {
  max-width: var(--measure);
  margin-inline: auto;
  padding-inline: var(--gutter);
}
```

## Important direct-child rule

Only direct children of `.article` can be assigned to its lines. If a content renderer adds a wrapper around every block, that wrapper is the grid item.

Either make the wrapper carry the placement class or establish the Grid on the wrapper that directly owns the blocks. `display: contents` can flatten a wrapper's box, but it has semantic and accessibility caveats and should not be a default escape hatch.

## Overflow audit

Full-bleed intentionally changes horizontal bounds, so test:

- a `320px` viewport;
- long code and unbreakable URLs;
- images with missing intrinsic dimensions;
- nested figures and captions;
- page zoom and different writing directions.

The grid defines where content may go; individual media still need `max-width: 100%` or an intentional local scroller.
