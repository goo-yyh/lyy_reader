# Subgrid

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/18-subgrid

Like Flexbox, CSS Grid has traditionally been a parent/child type of deal; the parent defines the layout, and the children participate in it.

This works fine for Flexbox, which is all about aligning children along a primary axis, but it’s a more significant limitation for CSS Grid. There are situations where it would be really convenient if we could pass a grid structure down through the DOM tree, so that deeply-nested elements like grand-children could use the same grid layout.

**This is the big idea behind subgrid.** It’s a recent addition to CSS Grid which makes it *way* more powerful. I hadn’t realized it at first, but subgrid opens up whole new possibilities for layout, things that just weren’t practical until now. ✨

I’ll show you some of the *very* cool things we can do with subgrid over the next couple of lessons, but for now, let’s focus on the basics.

## The fundamentals

Suppose we want to implement the following mockup:

![Mockup of a portfolio UI. On the left, there's a gray box with a heading and some smaller text. On the right, there's a collection of 6 pieces of artwork. The whole thing is arranged in a 4 by 2 grid, with the gray box on the left spanning two rows.](../../images/08_css_grid_17_01_mockup_of_a_portfolio_ui_on_the_left_there_s_a_gray_box_with_a_heading_and_some.png)

We can create this layout using a flat grid, no subgrid required. Here’s a quick implementation:

> Not a responsive layout
>
> To keep things as simple as possible, this layout is not responsive at all. Since you’re viewing this on a device with a smaller screen, you may have to scroll horizontally to view some of the layouts in this lesson.

If we check the “Grid” devtools, we see that this is a 4x2 grid, with the header spanning the first two rows:

![Screenshot of the UI shown above, with grid lines overlaid. The lines are labeled 1 through 5 horizontally, for the 4 columns, and 1 through 3 vertically, for the 2 rows.](../../images/08_css_grid_17_02_screenshot_of_the_ui_shown_above_with_grid_lines_overlaid_the_lines_are_labeled.png)

In order for this to work *without* subgrid, every grid participant has to be a direct child of the `.grid` container. Sure enough, if we inspect the HTML, we see the following structure:

```html
<div class="grid">
  <header>
    <h1>…</h1>
    <p>…</p>
  </header>
  <img alt="…" src="/img/thumb-sneakers.jpg" />
  <img alt="…" src="/img/thumb-rocket.jpg" />
  <img alt="…" src="/img/thumb-fish.jpg" />
  <img alt="…" src="/img/thumb-guitar-pedals.jpg" />
  <img alt="…" src="/img/thumb-machine.jpg" />
  <img alt="…" src="/img/thumb-particles.jpg" />
</div>
```

Semantically, this feels a bit *funky* to me. I feel like these images should be grouped in a list, since we’re displaying a *collection* of portfolio pieces. Proper semantic markup will provide more context to folks using assistive technologies like screen readers, and to search engines that are trying to make sense of our page.

Unfortunately, adding this extra markup throws a wrench into the grid:

```html
<div class="grid">
  <header>
    <h1>My Portfolio</h1>
    <p>
      A small selection of the works created using Blender. No robots or AI involved.
    </p>
    <p>
      In a real artist portfolio, there would be more text here.
    </p>
  </header>
  
  <!-- 👇 The images are grouped in an unordered list (<ul>): -->
  <ul>
    <li><img alt="…" src="/img/thumb-sneakers.jpg" /></li>
    <li><img alt="…" src="/img/thumb-rocket.jpg" /></li>
    <li><img alt="…" src="/img/thumb-fish.jpg" /></li>
    <li><img alt="…" src="/img/thumb-guitar-pedals.jpg" /></li>
    <li><img alt="…" src="/img/thumb-machine.jpg" /></li>
    <li><img alt="…" src="/img/thumb-particles.jpg" /></li>
  </ul>
</div>
```

Instead of having each image occupy its own grid cell, we instead cram *the entire list of images* into a single cell in the second column, leaving the final two columns totally empty. 😬

CSS subgrid allows us to extend the parent grid through that `<ul>` tag, so that each list item (containing an image) can participate in the grid layout. Here’s what that looks like:

```html
<style>
  .grid {
    display: grid;
    grid-template-columns: 35% 1fr 1fr 1fr;
  }
  .grid header {
    grid-row: 1 / 3;
  }
  /* 👇 The new styles: */
  .grid ul {
    grid-row: span 2;
    grid-column: span 3;
    display: grid;
    grid-template-rows: subgrid;
    grid-template-columns: subgrid;
  }
</style>

<div class="grid">
  <header>
    <h1>My Portfolio</h1>
    <p>
      A small selection of the works created using Blender. No robots or AI involved.
    </p>
    <p>
      In a real artist portfolio, there would be more text here.
    </p>
  </header>
  
  <ul>
    <li><img alt="…" src="/img/thumb-sneakers.jpg" /></li>
    <li><img alt="…" src="/img/thumb-rocket.jpg" /></li>
    <li><img alt="…" src="/img/thumb-fish.jpg" /></li>
    <li><img alt="…" src="/img/thumb-guitar-pedals.jpg" /></li>
    <li><img alt="…" src="/img/thumb-machine.jpg" /></li>
    <li><img alt="…" src="/img/thumb-particles.jpg" /></li>
  </ul>
</div>
```

There’s a lot going on here, so let’s unpack it.

1. Using
  
  grid-column
  
  and
  
  grid-row
  
  , we assign the
  
  <ul>
  
  to span three columns and two rows. This is how we specify
  
  which portion
  
  of the grid we want to share with the
  
  <ul>
  
  ’s descendants.
2. Next, we apply
  
  display: grid
  
  to the
  
  <ul>
  
  , to create a new child grid.
3. Finally, we pass along the row/column definitions using
  
  grid-template-rows
  
  and
  
  grid-template-columns
  
  . The
  
  subgrid
  
  keyword is the key bit of magic that ties the two grids together, allowing each
  
  <li>
  
  to occupy its own cell in the parent grid.

> A common misconception
>
> It might seem strange that we need to set `display: grid` on the child `<ul>`; we’re not trying to create a brand-new grid, we’re trying to *extend* the existing grid, right?
>
> Well, kinda. Technically, we *are* creating a new grid when we use subgrid, but that grid will inherit the *template* from the parent grid. There’s only one grid *structure*, but it can be shared by multiple grids.
>
> *Why did they set it up this way?* I think it makes sense when we remember that CSS is a collection of different layout modes. When we apply `display: grid` to an element, we opt into Grid layout for that element’s children. Without that declaration, the children would use regular ol’ Flow layout, which means they wouldn’t have any awareness of the grid template.
>
> It actually winds up being a good thing that subgrids create their own grids. It means that, for example, we can apply a different `gap` to the subgrid, if we want there to be more or less space between the rows/columns within the subgrid.

When I first learned about subgrid, this is the sort of scenario I was imagining: cases where nested HTML elements like `<ul>` + `<li>` or `<figure>` + `<figcaption>` block us from assigning the actual UI elements to the grid. CSS subgrid *is* a nifty lil’ escape hatch for these types of situations!

**That said, it's not like we haven’t had other ways to solve these kinds of problems.** Instead of sharing a single CSS grid template with subgrid, we could instead combine a Flexbox row with a nested grid:

```html
<style>
  /* Instead of CSS Grid, the parent uses Flexbox */
  .wrapper {
    display: flex;
    
    /* The first child uses 35% of the available size: */
    header {
      flex-basis: 35%;
    }
    
    /*
      The <ul> fills the rest of the Flex row,
      and creates a 3-column grid for its children:
    */
    .grid {
      flex: 1;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
    }
  }
</style>

<div class="wrapper">
  <header>
    <h1>My Portfolio</h1>
    <p>
      A small selection of the works created using Blender. No robots or AI involved.
    </p>
    <p>
      In a real artist portfolio, there would be more text here.
    </p>
  </header>
  
  <ul class="grid">
    <img src="/img/thumb-sneakers.jpg" />
    <img src="/img/thumb-rocket.jpg" />
    <img src="/img/thumb-fish.jpg" />
    <img src="/img/thumb-guitar-pedals.jpg" />
    <img src="/img/thumb-machine.jpg" />
    <img src="/img/thumb-particles.jpg" />
  </ul>
</div>
```

Instead of trying to rig everything up to use a single grid structure, we can often create the same layout with nested combinations of Flexbox/Grid. And honestly, I think I prefer this approach in this case! It feels simpler to me.

**But like I said earlier, this isn’t the most exciting use case for subgrid.** Now that we’ve covered the basic syntax, we can explore some of the more interesting possibilities. 😄
