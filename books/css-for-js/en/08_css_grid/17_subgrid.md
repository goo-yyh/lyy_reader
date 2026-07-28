# Subgrid

A normal nested grid creates independent tracks. A subgrid lets a nested grid reuse the tracks from the part of its parent grid that it spans.

This solves a specific problem: deeper descendants can align with the same rows or columns without copying track sizes.

## The portfolio layout

![A portfolio with an introduction and six artworks](../../images/08_css_grid_17_01_mockup_of_a_portfolio_ui_on_the_left_there_s_a_gray_box_with_a_heading_and_some.png)

The outer layout has four columns and two rows. The introduction spans the first column across both rows; a gallery wrapper occupies the remaining six cells.

![The portfolio with parent grid lines overlaid](../../images/08_css_grid_17_02_screenshot_of_the_ui_shown_above_with_grid_lines_overlaid_the_lines_are_labeled.png)

```html
<section class="portfolio">
  <header class="intro">
    <h1>Selected work</h1>
    <p>Six studies in color, texture, and form.</p>
  </header>

  <div class="gallery">
    <img src="work-1.jpg" alt="Red geometric study" />
    <img src="work-2.jpg" alt="Blue paper sculpture" />
    <img src="work-3.jpg" alt="Yellow ceramic vessel" />
    <img src="work-4.jpg" alt="Green textile pattern" />
    <img src="work-5.jpg" alt="Black and white photograph" />
    <img src="work-6.jpg" alt="Orange glass object" />
  </div>
</section>
```

```css
.portfolio {
  display: grid;
  grid-template-columns: minmax(14rem, 1fr) repeat(3, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(10rem, 1fr));
  gap: 1rem;
}

.intro {
  grid-row: 1 / -1;
  padding: 2rem;
  background: #e7e7e7;
}

.gallery {
  grid-column: 2 / -1;
  grid-row: 1 / -1;

  display: grid;
  grid-template-columns: subgrid;
  grid-template-rows: subgrid;
}

.gallery img {
  display: block;
  width: 100%;
  height: 100%;
  min-width: 0;
  object-fit: cover;
}
```

Three steps make this work:

1. `.gallery` is placed across three parent columns and two parent rows.
2. It becomes a grid container itself.
3. `subgrid` makes its column and row tracks correspond to the parent tracks it covers.

Inside `.gallery`, line number 1 refers to its own first inherited line, even though that line is line 2 in the parent.

## Subgrid one axis at a time

Subgrid is axis-specific. Cards commonly share parent rows while keeping independent columns:

```css
.card-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: auto auto 1fr auto;
  gap: 1rem;
}

.card {
  grid-row: span 4;
  display: grid;
  grid-template-rows: subgrid;
  row-gap: 1rem;
}
```

The cards share four row tracks, but each card's inline layout remains ordinary because `grid-template-columns` was not changed.

## Content still participates in sizing

The subgrid does not copy a frozen track width. Its items participate in the intrinsic sizing of the corresponding parent tracks.

If a heading inside one subgrid needs a wider content-based column, it can influence that shared parent column. This is what makes sibling cards react to each other's content.

In the subgridded axis, the subgrid itself contributes as though empty for track sizing; its descendants provide the relevant contributions.

## Gaps

The initial `normal` gap on a subgrid matches the parent gap in the subgridded axis. You can override it:

```css
.gallery {
  column-gap: 0.25rem;
  row-gap: 2rem;
}
```

Changing a subgrid gap does not create new tracks. The specification adjusts descendant contributions around the shared parent gutters so the lines stay aligned. Unless the design requires a difference, inheriting the parent spacing is easiest to reason about.

## Line names pass through

Parent line names that fall within the subgrid's span are available inside it, and the subgrid can add local names:

```css
.outer {
  grid-template-columns:
    [content-start] 1fr
    [media-start] 2fr
    [content-end];
}

.inner {
  grid-column: content-start / content-end;
  display: grid;
  grid-template-columns: subgrid [details-start];
}
```

Numeric indexes are local; inherited line names preserve structural meaning. Prefer names when several nesting levels need to align.

## Responsive fallback to an independent grid

```css
@media (width < 48rem) {
  .portfolio {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
  }

  .intro,
  .gallery {
    grid-column: auto;
    grid-row: auto;
  }

  .gallery {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: auto;
  }
}
```

At narrow widths, the parent no longer provides six useful cells, so the gallery deliberately switches back to an independent two-column grid.

## When subgrid is the right tool

Use it when:

- descendants in separate components must share track boundaries;
- content in one nested component should influence a shared intrinsic track;
- copying a parent's column definitions would drift or fail responsively.

Do not use it merely because grids are nested. Independent nested grids are simpler when their tracks do not need to align.
