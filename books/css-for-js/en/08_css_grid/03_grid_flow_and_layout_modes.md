# Grid Flow and Layout Modes

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/04-grid-flow

Alright, let's create some grids!

Like Flexbox, we can enable the Grid layout mode with the `display` property:

```css
.wrapper {
  display: grid;
}
```

Here's what happens when we dump some stuff into this element:

This is known as an *implicit grid*. We haven't told the engine what the rows and columns should be, and so it's come up with its own grid, based on the number of children.

By default, it creates 1 new row for each element. Because our grid parent is given 3 children, we'll wind up with a 1x3 grid:

Grid children![](../../images/08_css_grid_03_01_stem.png)Grid structure![](../../images/08_css_grid_03_02_stem.png)

*Heads up!* This is one of those interactive widgets. Hover or focus to see the transformation.

Implicit grids want to fill the available space. Notice that the elements stretch across the horizontal space like block-level elements in Flow.

If we give our grid a fixed height, we notice the same behaviour with rows:

```html
<style>
  .wrapper {
    display: grid;
    height: 300px;
  }
</style>

<div class="wrapper">
  <header>Hello World</header>
  <section>Stuff here</section>
  <footer>Copyright notice</footer>
</div>
```

Because our grid is 300px tall, each row winds up being 100px tall. Each element in our grid spans the entire width and height of its cell by default.

Grid children![](../../images/08_css_grid_03_03_stem.png)Grid structure![](../../images/08_css_grid_03_04_stem.png)

## Inspecting grids in the devtools

> Video skipped.

In this video, we see how to use the CSS Grid devtools to visualize the grid structure. This is especially important when our grid children don't align perfectly with the grid structure:

Grid children![](../../images/08_css_grid_03_05_stem.png)Grid structure![](../../images/08_css_grid_03_06_stem.png)

**Update:** In the video, I mention that Chrome's Grid Inspector struggles with the iframes on this platform, and that you can fix it by refreshing the page. You can also fix it by closing and reopening the devtools! Still annoying, but less trouble.

## Grid auto flow

So far, all of the grids we've seen have been 1 × 𝓃, where 𝓃 is the number of children. We wind up with a single column and 𝓃 rows.

What if we want to distribute the elements horizontally instead of vertically, though?

We can change the flow direction for implicit grids with the `grid-auto-flow` property:

1

2

3

4

grid-auto-flow

row (default)

column

At first glance, this feels quite a bit like `flex-direction`, but there's a critical difference.

The truly unique thing about Flexbox is that it's bi-directional. By flipping `flex-direction` from `row` to `column`, we're changing which axis is the primary axis, and which one is the cross axis.

In CSS Grid, there's no such thing as a "primary axis" or a "cross axis". The concept doesn't exist.

Instead, CSS Grid has rows and columns. The rows are always arranged along the "block" axis. In English and other horizontal languages, this is the vertical axis. Rows are always stacked one on top of the other. Columns are always arranged along the "inline" axis (horizontally).

CSS Grid is like Flow layout in this respect. Rows are distributed along the "block" axis, just like block-level elements in Flow.

When we change `grid-auto-flow` from `row` to `column`, we're not fundamentally changing the orientation of our grid; everything stays the same, except for the fact that our grid will have multiple columns instead of multiple rows.
