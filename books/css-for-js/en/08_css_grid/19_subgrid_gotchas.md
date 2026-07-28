# Subgrid Gotchas

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/18.02-subgrid-gotchas

As I’ve been experimenting with subgrid, there have been a couple of things that have caught me off guard. Let’s go over them, so that you’ll be well-prepared!

## Reserving space for the subgrid

Sharing *columns* with subgrid tends to be pretty intuitive, but things get a bit more quirky when sharing *rows*.

To help me explain, let’s look at a different example. Suppose our design team wants us to build the following pricing UI, to show the features included at different price tiers:

![two cards side-by-side, listing the features included with two different packages. The text for each feature is sometimes long enough that it wraps onto a second line, but the two lists stay perfectly aligned, so that the first line of each feature is sitting on the same baseline as the equivalent feature in the opposite card](../../images/08_css_grid_19_01_two_cards_side_by_side_listing_the_features_included_with_two_different_packages.png)

This *seems* like a pretty straightforward task, but the devil is in the details. If we use a typical Grid or Flexbox strategy, we’ll wind up with asymmetrical rows:

![two cards side-by-side, listing the features included with two different packages. The text for each feature is sometimes long enough that it wraps onto a second line, but the two lists stay perfectly aligned, so that the first line of each feature is sitting on the same baseline as the equivalent feature in the opposite card](../../images/08_css_grid_19_02_two_cards_side_by_side_listing_the_features_included_with_two_different_packages.png)

This might *look* right at a quick glance, but notice how the features don’t line up. In the original mockup, the first line of every feature is perfectly aligned with the same feature in the opposite card!

Historically, the only way to achieve this sort of thing in CSS has been with Table layout (using `<table>` tags, or `display: table`). It’s not really practical to use a table here, though, since we’d need each card to be its own column in the same table, and we can’t easily style table columns.

**Subgrid to the rescue!** At least in theory, we should be able to let both cards share a single grid, like this:

![The mockup from earlier but with the Grid devtools overlay, showing that each feature is perfectly aligned in a row across both cards](../../images/08_css_grid_19_03_the_mockup_from_earlier_but_with_the_grid_devtools_overlay_showing_that_each_fea.png)

Unfortunately, there’s a very easy mistake to make. See if you can spot the problem with this code:

```html
<style>
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;

    .card, .card ul {
      display: grid;
      grid-template-rows: subgrid;
    }
  }
</style>

<div class="grid">
  <div class="card">
    <h2>Pro Package</h2>
    <ul>
      <li>Up to 4 team accounts.</li>
      <li>Basic workflows.</li>
      <li>Connect with Slack™.</li>
      <li>Up to 3 knowledge bases, with 100gb total storage.</li>
      <li>Limited AI assistant (depending on region and language).</li>
    </ul>
  </div>
  <div class="card">
    <h2>Enterprise Package</h2>
    <ul>
      <li>Unlimited team accounts.</li>
      <li>Advanced, fully-customizeable workflows.</li>
      <li>Connect with Slack™, Microsoft Teams™, Discord™, and 5 other popular integrations.</li>
      <li>Unlimited knowledge bases.</li>
      <li>Unlimited robots. 🤖</li>
    </ul>
  </div>
</div>
```

All of the text is clumped up in the same spot! If we inspect this using the Grid devtools, we discover that we’ve wound up with a 2×1 grid. All of the content within each card is smushed into a single row. 😬

Typically, with CSS Grid, we don’t need to explicitly define any rows. I usually define the number of *columns*, and trust the grid algorithm to add new rows as-needed, so that each child gets its own grid cell.

With subgrid, we need to change our approach, since by default, our child grid will only span a single grid column/row. If we want it to occupy *multiple* rows, we need to reserve them explicitly.

Here’s what the fix looks like:

```html
<style>
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;

    .card {
      /* Instruct the .card to span across 6 rows: */
      grid-row: span 6;
      display: grid;
      grid-template-rows: subgrid;
    }
    .card ul {
      /* Instruct the list within to span across 5 rows: */
      grid-row: span 5;
      display: grid;
      grid-template-rows: subgrid;
    }
  }
</style>

<div class="grid">
  <div class="card">
    <h2>Pro Package</h2>
    <ul>
      <li>Up to 4 team accounts.</li>
      <li>Basic workflows.</li>
      <li>Connect with Slack™.</li>
      <li>Up to 3 knowledge bases, with 100gb total storage.</li>
      <li>Limited AI assistant (depending on region and language).</li>
    </ul>
  </div>
  <div class="card">
    <h2>Enterprise Package</h2>
    <ul>
      <li>Unlimited team accounts.</li>
      <li>Advanced, fully-customizeable workflows.</li>
      <li>Connect with Slack™, Microsoft Teams™, Discord™, and 5 other popular integrations.</li>
      <li>Unlimited knowledge bases.</li>
      <li>Unlimited robots. 🤖</li>
    </ul>
  </div>
</div>
```

The extra-complicated thing about this setup is that we’re extending the grid down *two* layers:

- First, we extend it to
  
  <div class="card">
  
  , which includes an
  
  <h2>
  
  and a
  
  <ul>
  
  .
- Next, we extend it to that child
  
  <ul>
  
  , so that the individual list items each get their own row.

There are 5 list items in this case, which means we need 6 rows total (one for the heading, five for the list). If we don’t “reserve” all of these rows explicitly, then the browser will shove everything into a single row and make a big mess, like we saw above.

**This is mind-bending stuff, but it becomes intuitive with a bit of practice.** The thing to keep in mind is that subgrids, by default, will only occupy a single grid cell. In order to spread a group of items across multiple grid rows, the subgrid must first stretch across that area itself.

> Dynamic data?
>
> In the example above, I knew exactly how many rows I needed, because the content was static. But what if we’re using *dynamic* data, and we don’t actually *know* how many rows we’ll need? And what if each column has a *different* number of rows??
>
> In cases like this, there is a hacky workaround we can use:
>
> ```css
> .card,
> .card ul {
>   grid-row: span 99;
>   display: grid;
>   grid-template-rows: subgrid;
> }
> ```
>
> Instead of specifying the exact number of rows needed, we can instead pick a big number like 99, one that will *definitely* exceed the actual number of rows. We’ll wind up with a 99-row grid, and all of the unused rows will stack up together at the bottom.
>
> As hacky as this feels, it’s fairly harmless; as far as I can tell, there isn’t a significant performance cost to having a bunch of empty rows, and by default, they’ll all take up 0px of height, so they won’t affect the layout at all.
>
> **The big downside to this approach is that we lose the ability to use the `gap` property.** `gap` will add space between all rows, even empty ones, so if we wind up with dozens of empty rows at the bottom of our grid, we’ll also wind up with a *ton* of empty space.

> Why doesn’t the auto-assignment algorithm work with subgrid?
>
> You might be wondering *why* we need our child grid to span across multiple rows. Why do we need to write `grid-row: span 6`? Couldn’t the algorithm figure it out, based on how many children are within the subgrid?
>
> This confused me at first too, but there is actually a valid reason for this limitation.
>
> To understand what’s going on here, let’s forget about subgrid for a sec. When working with a typical CSS grid, we can set it up in one of two ways:
>
> 1. Define an explicit number of rows using
>
>   grid-template-rows
>
>   on the parent (a top-down approach).
> 2. Leave
>
>   grid-template-rows
>
>   set to the default value of
>
>   auto
>
>   , which will allow the grid structure to be dynamically derived from the children (a bottom-up approach).
>
> In our “pricing cards” example, we’d *like* to use the bottom-up approach, having the number of grid rows computed based on the number of children, but when we set `grid-template-rows: subgrid`, we’re specifically instructing the inner grids to *inherit the grid structure from the parent.*
>
> In CSS, data can only be sent in one direction; either it’s set on the parent and passed down through the children, or it’s calculated by the children and bubbles up to the parent. We can’t combine approaches. Conceptually, this is the same issue we run into with [percentage-based heights](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-height) and with [container queries](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/18-container-queries#solving-an-impossible-problem). It’s yet another impossible recursive situation, where we’re asking the parent to depend on the child, and the child to depend on the parent.
>
> Special thanks to [Max Duval](https://bsky.app/profile/mxdvl.com/post/3m6j5l5reec2u) for helping me sort this out!

## Nested grid numbers

We got the gnarliest gotcha out of the way first! I promise the next two won’t be as intellectually taxing. 😅

As we saw in the [“Tracks and Lines” lesson](https://courses.joshwcomeau.com/css-for-js/07-css-grid/08-tracks-and-lines), we can assign our grid children using line numbers:

```css
.child {
  /* Sit in the 2nd row, from row line 2 to row line 3: */
  grid-row: 2;

  /* Span the entire width of the grid: */
  grid-column: 1 / -1;

}
```

When we inherit a portion of the grid using `grid-template-rows: subgrid` or `grid-template-columns: subgrid`, **the line numbers get reset.**

Here’s an example of what I’m talking about:

```html
<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(4, 1fr);

    .subgrid {
      grid-column: 2 / 5;
      grid-row: 2 / 5;
      display: grid;
      grid-template-columns: subgrid;
      grid-template-rows: subgrid;

      .child {
        grid-column: 2;
        grid-row: 2;
      }
    }
  }
</style>

<div class="grid">
  <div class="subgrid">
    <div class="child"></div>
  </div>
</div>
```

Our yellow `.child` is assigned to `grid-column: 2` and `grid-row: 2`, but it winds up sitting in the *third* of the grid’s four rows and columns. 🤔

It turns out that while the grid *template* is inherited with subgrid, the *line indexes* don’t. Our `.subgrid` grid inherits columns/rows 2 through 4, but internally, they get re-indexed as 1 through 3.

We can see this using the grid devtools in the Elements inspector:

![Screenshot showing the devtools enabled on both the main grid and the subgrid. The main grid has each line labeled 1 through 5. The inner grid spans from lines 2 through 5, but internally they get relabeled as 1 through 4](../../images/08_css_grid_19_04_screenshot_showing_the_devtools_enabled_on_both_the_main_grid_and_the_subgrid_th.png)

In my mind, I had been thinking of line numbers as unique IDs, and so I figured that if the subgrid is inheriting the grid template, those IDs would come along for the ride too. But if we think of these line numbers as *indices* rather than IDs, this behaviour makes a lot more sense. In every grid, the first line has index 1, even if that row/column is inherited from a parent grid.

> Accessing grid areas from a subgrid?
>
> As we learned in the [“Grid Areas” lesson](https://courses.joshwcomeau.com/css-for-js/07-css-grid/07-grid-areas), we can also assign our grid children to specific areas using the `grid-area` property.
>
> This got me wondering: can the elements within a subgrid still access the named areas defined by the *parent* grid?
>
> **Fortunately, the answer is yes.** Here’s a quick example:
>
> ```html
> <style>
>   .grid {
>     display: grid;
>     grid-template-columns: repeat(4, 1fr);
>     grid-template-rows: repeat(4, 1fr);
>     grid-template-areas:
>       'a b c d'
>       'e f g h'
>       'i j k l'
>       'm n o p';
>
>     .subgrid {
>       grid-column: 2 / 5;
>       grid-row: 2 / 5;
>       display: grid;
>       grid-template-columns: subgrid;
>       grid-template-rows: subgrid;
>
>       .child {
>         grid-area: p;
>       }
>     }
>   }
> </style>
>
> <div class="grid">
>   <div class="subgrid">
>     <div class="child"></div>
>   </div>
> </div>
> ```

## Incompatibility with fluid grids

As we learned in the [“Fluid Grids” lesson](https://courses.joshwcomeau.com/css-for-js/07-css-grid/09-fluid-grids), we can create grids with a dynamic number of columns using this world-famous grid snippet:

```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
}
```

The idea here is to create a grid with as many columns as possible, as long as those columns are at least 100px wide. This means that as the container grows, new columns will be added:

```html
<style>
  .grid {
    display: grid;
    grid-template-columns:
      repeat(
        auto-fill,
        minmax(100px, 1fr)
      );
  }
</style>

<div class="grid">
  <div class="child">A</div>
  <div class="child">B</div>
  <div class="child">C</div>
  <div class="child">D</div>
  <div class="child">E</div>
  <div class="child">F</div>
</div>
```

This is a very cool approach, but unfortunately, it doesn’t quite work with some of the new UI possibilities introduced by subgrid. For example, the “portfolio card” grid we explored earlier requires that we list the specific number of columns. We can’t use `auto-fill` or `auto-fit`.
