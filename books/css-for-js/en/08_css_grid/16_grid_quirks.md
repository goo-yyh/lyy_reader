# Grid Quirks

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/17-grid-quirks

This lesson collects a handful of curious / counterintuitive things I've stumbled across with CSS Grid

## Row limit

In Chrome, grids are limited to 1000 rows. If an implicit grid is given 1002 children, the final 3 children will occupy the same cell. You can [see an example of this behaviour](https://codepen.io/joshwcomeau/pen/VwbvNOr).

> Update: the limit has been increased!
>
> Starting in Chrome 96, released in November 2021, the grid row limit has been bumped to 100,000 rows!
>
> That said, we shouldn't *actually* try and render that many items; Google recommends not exceeding 1500 DOM nodes, on the entire page! If you have a massive dataset that you want to render, you can use **virtualization.**
>
> Virtualization is an advanced technique that uses JS to remove DOM nodes not currently on-screen. It's beyond the scope of this course. For React devs, I recommend [react-window](https://github.com/bvaughn/react-window) by Brian Vaughn.

## Margin collapse

As in Flexbox, the margin on grid children won't collapse, in either direction:

Margin collapse is a feature of Flow layout, and these paragraphs are being arranged according to Grid layout.

## Z-index works with grid children

In [Module 2](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/07-stacking-contexts#z-index), we learned about how `z-index` can be used to control the stacking order of elements in the same stacking context.

Normally, `z-index` only works in *positioned layout*: the element needs to set `position` to `relative`/`absolute`/`fixed`/`sticky`. But an exception has been carved out for CSS Grid: A grid child can use `z-index` even if it doesn't change the `position` property.

```html
<style>
  .wrapper {
    display: grid;
  }
  
  .box.grid {
    /*
      Change me to '1' to see
      the difference!
    */
    z-index: 1;
  }
  
  .box.absolute {
    position: absolute;
    z-index: 2;
    top: 20px;
    left: 20px;
  }
</style>

<div class="wrapper">
  <div class="box grid"></div>
  <div class="box absolute"></div>
</div>
```

By setting `z-index` on a grid child, it will create a stacking context.

## Weirdness with “fr” on rows

The `fr` unit allows us to divvy up extra space in a grid container.

This makes sense when we use it in our columns, and it makes sense when we use it on rows within a specified-height container… but things get a little strange in other situations:

```html
<style>
  .grid {
    display: grid;
    grid-template-rows: 1fr 1fr 2fr;
    gap: 16px;

    height: 300px;
  }
  
  .box {
    border: 2px solid;
  }
  /* .box.one {
    height: 100px;
  } */
</style>
<div class="grid">
  <div class="box one"></div>
  <div class="box two"></div>
  <div class="box three"></div>
</div>
```

We've given a grid child a specific height… and for some reason, that affects the height of all the rows??

This quirk is more academic than practical, since I can't remember ever wishing to use the `fr` unit in this way… but it can teach us a lot about how the grid algorithm works!

This topic is explored in depth in a Video Archive video, [“Grid Row ‘fr’ Weirdness”](https://courses.joshwcomeau.com/css-for-js/video-archive/010-fr-in-depth).
