# Introduction

![CSS Grid cover](../../images/08_css_grid_01_cover.png)

CSS Grid is a two-dimensional layout system. It lets us define rows and columns on a container, then place its children into that shared coordinate system.

This makes Grid especially useful when relationships matter in both axes:

- a page shell with a header, sidebar, main area, and footer;
- a card collection whose columns should line up;
- an article whose images occasionally break out of the text measure;
- a calendar, dashboard, or newspaper layout.

![A three-column newspaper layout](../../images/08_css_grid_01_01_a_screenshot_of_a_3_column_newspaper_website.png)

## Grid and Flexbox solve different shapes

Flexbox distributes items along one primary axis. It is often the best choice for a navigation row, a button group, or a stack of controls.

Grid controls rows and columns together. An item can span multiple tracks, overlap another item, or align with content several siblings away.

This is not a competition. A common page uses Grid for its large-scale structure and Flexbox inside individual components.

## The core workflow

A useful Grid workflow has four steps:

1. Turn a container into a grid formatting context.
2. Describe the explicit tracks, areas, or both.
3. Let auto-placement handle ordinary items.
4. Add explicit placement only where the design requires it.

```html
<main class="page">
  <nav>Navigation</nav>
  <article>Main story</article>
  <aside>Related stories</aside>
</main>

<style>
  .page {
    display: grid;
    grid-template-columns: 12rem minmax(0, 1fr) 16rem;
    gap: 1.5rem;
  }

  @media (width < 48rem) {
    .page {
      grid-template-columns: 1fr;
    }
  }
</style>
```

The `minmax(0, 1fr)` middle track is deliberately allowed to shrink below its content's intrinsic minimum. Later lessons explain why this prevents common overflow bugs.

## What this module builds

We will move from the mental model to practical construction:

- tracks, lines, cells, areas, and the explicit/implicit grid;
- auto-placement, alignment, intrinsic sizing, and fluid repetition;
- dividers, centered headers, sticky sidebars, and full-bleed content;
- overflow diagnosis and durable fixes;
- subgrid, including dynamic card layouts and its important constraints;
- a complete responsive newspaper workshop.

The goal is not to memorize snippets. It is to understand which part of the Grid algorithm owns each result, so that unfamiliar layouts become predictable.
