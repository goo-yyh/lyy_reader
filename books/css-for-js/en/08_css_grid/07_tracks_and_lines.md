# Tracks and Lines

Grid items are placed between lines. A grid with three columns has four column lines; a grid with three rows has four row lines.

![A three-by-three grid with numbered row and column lines](../../images/08_css_grid_07_01_a_3x3_grid_is_shown_and_an_animation_plays_that_shows_how_the_3_columns_have_lin.png)

![Column line numbering](../../images/08_css_grid_07_02_grid_lines_demo_cols.png)

![Row line numbering](../../images/08_css_grid_07_03_grid_lines_demo_rows.png)

## Positive and negative numbers

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, 6rem);
}

.wide {
  grid-column: 1 / 3;
}

.full-width {
  grid-column: 1 / -1;
}
```

`1 / 3` starts at line 1 and stops at line 3, so it spans two columns. The end line is exclusive.

Negative numbers count backward from the end edge of the **explicit grid**: `-1` is its final line. This is convenient for spanning an explicit template, but it does not mean “the last implicit line.”

## Shorthands and spans

```css
.tile {
  grid-column: 2 / span 2;
  grid-row: span 2;
}
```

`span 2` means cross two tracks from the resolved opposite edge. If only a span is specified, auto-placement chooses the starting position while honoring that size.

The four-value `grid-area` shorthand follows this order:

```css
.hero {
  grid-area: 1 / 1 / 3 / 4;
  /* row-start / column-start / row-end / column-end */
}
```

Named areas also use `grid-area`, so descriptive names are often clearer than four numbers.

## Named lines

Line names document structural boundaries:

```css
.article-grid {
  display: grid;
  grid-template-columns:
    [full-start] minmax(1rem, 1fr)
    [content-start] minmax(0, 42rem)
    [content-end] minmax(1rem, 1fr)
    [full-end];
}

.article-grid > * {
  grid-column: content-start / content-end;
}

.article-grid > .full-bleed {
  grid-column: full-start / full-end;
}
```

A line can have several names, and the same name can appear on several lines.

```css
.calendar {
  grid-template-columns: repeat(7, [day-start] 1fr [day-end]);
}

.weekend {
  grid-column: day-start 6 / day-end 7;
}
```

`day-start 6` means the sixth line named `day-start`, not line number 6.

## Auto-placement with partial positions

You can lock one axis and leave the other automatic:

```css
.notice {
  grid-column: 2 / -1;
  grid-row: auto;
}
```

The item always occupies the chosen columns. The auto-placement algorithm finds the first available row where it fits.

## Practice

Given a four-column grid, write placements for:

1. an item spanning every explicit column;
2. an auto-placed item spanning two columns;
3. an item in the last explicit column;
4. an item spanning rows 2 and 3.

```css
.all-columns {
  grid-column: 1 / -1;
}

.two-columns {
  grid-column: span 2;
}

.last-column {
  grid-column: -2 / -1;
}

.two-rows {
  grid-row: 2 / 4;
}
```

When placement gets difficult to read, name the important boundaries or use a valid rectangular area template. Line numbers are coordinates, not meaning.
