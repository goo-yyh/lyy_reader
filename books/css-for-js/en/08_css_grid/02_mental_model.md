# Mental Model

A grid is a coordinate system created by a container. Its direct in-flow children become grid items and are placed inside that system.

![A symmetrical grid with two columns and three rows](../../images/08_css_grid_02_01_a_symmetrical_grid_with_2_columns_and_3_rows.png)

## The vocabulary

The terms describe different parts of the same structure:

- **Grid line:** a boundary. Three columns have four column lines.
- **Track:** the space between two adjacent lines—a row or a column.
- **Cell:** the intersection of one row track and one column track.
- **Area:** one or more adjacent cells forming a rectangle.
- **Gap:** space inserted between tracks; it is not an extra track.
- **Grid item:** a direct in-flow child of the grid container.

Tracks do not have to be symmetrical:

![An asymmetrical grid with three rows](../../images/08_css_grid_02_03_an_asymmetrical_grid_with_3_rows.png)

A useful way to think about the system is “lines first, boxes second.” We define invisible boundaries; items choose which boundaries they occupy.

## The explicit and implicit grid

Tracks named by `grid-template-columns`, `grid-template-rows`, or `grid-template-areas` form the **explicit grid**. If placement requires more space, Grid creates **implicit tracks**.

```html
<div class="grid">
  <div>A</div>
  <div>B</div>
  <div>C</div>
</div>

<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-auto-rows: 4rem;
    gap: 0.75rem;
  }
</style>
```

The two columns are explicit. No rows were declared, so auto-placement creates two implicit rows and sizes each with `grid-auto-rows`.

Implicit tracks are not errors; they are part of Grid's design. The distinction matters because:

- negative line numbers count from the edges of the explicit grid;
- `grid-auto-rows` and `grid-auto-columns` size implicit tracks;
- an accidental far-away placement can silently create extra tracks.

## Items occupy areas, not “slots”

![The holy-grail page layout](../../images/08_css_grid_02_07_the_holy_grail_layout.png)

One item may span several cells:

```html
<div class="page">
  <header>Header</header>
  <nav>Navigation</nav>
  <main>Main content</main>
  <aside>Aside</aside>
  <footer>Footer</footer>
</div>

<style>
  .page {
    display: grid;
    grid-template-columns: 12rem minmax(0, 1fr) 14rem;
    grid-template-rows: auto 1fr auto;
    min-height: 100dvh;
  }

  header,
  footer {
    grid-column: 1 / -1;
  }
</style>
```

The header and footer cross all explicit columns. The grid lines still continue behind those items; an element does not cut or erase a track.

![Grid lines continue through spanning items](../../images/08_css_grid_02_10_close_up_shot_of_the_last_image_with_the_annotation_column_cuts_through_behind_e.png)

Items may also overlap if their assigned areas intersect. Painting order then follows the grid painting rules and can be controlled with `z-index`.

## The grid and its container are not always the same size

Fixed or content-sized tracks can use less space than the container. `justify-content` and `align-content` position the track collection inside the remaining space.

![A grid with unused inline space](../../images/08_css_grid_02_11_a_grid_with_extra_space_on_the_right.png)

By contrast, `justify-items` and `align-items` align each item inside its own grid area. Keeping these two levels separate prevents many alignment mistakes.

## Only direct children participate

```html
<div class="grid">
  <section class="card">
    <h2>Title</h2>
    <p>Copy</p>
  </section>
</div>
```

`.card` is a grid item. Its `h2` and `p` are not part of `.grid`; they use `.card`'s own layout mode. To share the parent tracks with deeper descendants, the intermediate item must itself become a grid, and in suitable cases can use `subgrid`.

## A reliable debugging sequence

When a grid surprises you, ask:

1. Which element establishes the grid?
2. Which children are actual grid items?
3. Which tracks are explicit, and which are implicit?
4. What are the items' start and end lines?
5. Is the extra space inside an item, a track, or the container?

Browser grid overlays make these invisible boundaries visible, but the vocabulary above is what lets us interpret the overlay.
