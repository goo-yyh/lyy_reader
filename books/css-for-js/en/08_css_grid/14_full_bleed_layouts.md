# Full Bleed Layouts

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/15-full-bleed

A common blog layout involves a single, centered column of text:

![A blog layout with a single large column](../../images/08_css_grid_14_01_a_blog_layout_with_a_single_large_column.png)

In Module 1, we learned about [a max-width wrapper utility](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/10-widths#max-width-wrapper) that can help us with this. We can even combine it with [the “ch” unit](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/06-text-styling) from Module 6, for a pretty solid approach:

(In a *real* setting, we'd want to use 50-75ch, but I've chosen a smaller value in this case because the “Result” tab is so narrow!)

Using a max-width wrapper is a solid approach, but it does lock us in; every in-flow child will be constrained by that container.

But what if we wanted to allow certain children to "break free", and fill the entire window width?

![A blog layout with a single large column](../../images/08_css_grid_14_02_a_blog_layout_with_a_single_large_column.png)

Having an element stretch from edge to edge is known as a "full-bleed" element, a term borrowed from the publishing world when magazine ads would be printed right to the edge of the page.

At first blush, this seems like an impossible problem. If our child is in-flow, it will be bound by its containing block (in this case, `.max-width-wrapper`). And if we take it out of flow, it will break our layout / cause overlaps.

Fortunately, CSS Grid offers a very clever solution to this problem.

Here's an MVP of the solution. Take a moment and see if you can figure out how it works:

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns:
      1fr
      min(30ch, 100%)
      1fr;
  }
  .wrapper > * {
    grid-column: 2;
  }
  .full-bleed {
    grid-column: 1 / -1;
  }
  
  .meerkat {
    display: block;
    width: 100%;
    height: 300px;
    object-fit: cover;
  }
</style>

<main class="wrapper">
  <h1>Some Heading</h1>
  <p>
    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
  </p>
  <div class="full-bleed">
    <img
      alt="a satisfied-looking cute meerkat"
      src="https://courses.joshwcomeau.com/cfj-mats/meerkat.jpg"
      class="meerkat"
    />
  </div>
  <p>
    It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
  </p>
</main>
```

There's a lot going on here, so let's unpack it!

## Grid construction

We've created a grid with 3 explicit columns.

- Our left column takes up
  
  1fr
- Our center column, where our content will go, takes up
  
  min(30ch, 100%)
- Our right column takes up
  
  1fr

[As we saw in an earlier lesson](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/06-text-styling), the `ch` unit is equal to the width of the `0` character, in the current font. Let's assume that in the current situation, our `0` character is 15px wide. This means that our `30ch` value translates to `450px`.

`450px` is too wide to fit on many mobile displays. That's why we have that `min()` function. It clamps this value so that it never grows above 100% of the available space. On a 375px-wide phone, our center column will be 375px wide, not 450px.

Our two side columns will share whatever space remains. Like auto margins, this is a clever way to make sure the middle column is centered.

Let's imagine that our window is 650px wide. Our center column eats up 450px of space, so there's 200px left over. Because both side columns consume `1fr`, they each take 100px, pushing the middle column into the center of the screen.

Here's a visualization showing how this works:

1fr

30ch

1fr

## Column assignments

As we start adding children to this grid, they'll be assigned into the first available cell. This doesn't work for us: we want all of our content to be assigned to that middle column by default!

That's where this CSS comes in:

```css
.wrapper > * {
  grid-column: 2;
}
```

The asterisk (`*`) is a wildcard: it matches everything. This means that every child we pop into this grid will be lined up inside the 2nd column.

Every new child will create its own implicit row, and occupy the center column:

<h1>

<p>

<p>

<p>

> Wildcard performance
>
> You may have heard that using the wildcard selector (*) is bad practice. Some will tell you that it is slow, and can affect the overall performance of your page.
>
> 20 years ago, this was something to think about. Today, browsers are so optimized that we don't really need to worry so much about selector performance; a [2011 article from Nicole Sullivan](https://calendar.perfplanet.com/2011/css-selector-performance-has-changed-for-the-better/) talks about some of the optimizations that browsers make to optimize selector lookups, and it's only gotten more sophisticated since then.
>
> There probably are synthetic benchmarks that show a perceptible difference between different selector patterns, but in my own work, I've never noticed any issues using the wildcard selector.

## Full-bleed children

Finally, we need a way to "opt in" to the full-bleed behaviour!

That's where this fella comes in:

```css
.full-bleed {
  grid-column: 1 / -1;
}
```

Any child that applies the `.full-bleed` class will stretch from the first column line to the last column line.

Here's how this works by default:

<h1>

<p>

<img class="full-bleed">

<p>

This can lead to some *very* tall images, on very wide screens, so I like to combine it with a fixed height and `object-fit`:

```css
.meerkat {
  display: block;
  width: 100%;
  height: 300px;
  object-fit: cover;
}
```

For more information on `object-fit`, check out the lesson on [Fit and Position](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/14-img-fit).

> Negative numbers?
>
> Our `.full-bleed` class sets its column to `1 / -1`. Why are we mixing positive and negative numbers??
>
> Every grid line has a positive number (counting from the left) and a negative number (counting from the right). We're saying in this snippet that we want our element to start on the first column from the left, and end on the first column from the right, spanning the entire grid.
>
> It's functionally equivalent to this:
>
> ```css
> .full-bleed {
>   grid-column: 1 / 4;
> }
> ```
>
> The benefit to using `1 / -1` is that it future-proofs our code. If we ever decide to add another column to this grid, `1 / 4` will need to be updated to `1 / 5`, but `1 / -1` will always stretch across the *whole* grid, no matter how many columns it has.

## Adding gutters

You may have noticed that when the window is smaller, things feel very cramped:

![Screenshot from a smaller window with no padding](../../images/08_css_grid_14_03_screenshot_from_a_smaller_window_with_no_padding.png)

We haven't added any gap or padding to this grid, and so it makes sense that the contents would run right up to the edge.

If we add padding to the grid itself, it will give us some breathing room, but it also stops the full-bleed elements from truly being full-bleed:

```css
.wrapper {
  display: grid;
  grid-template-columns:
    1fr
    min(30ch, 100%)
    1fr;
  padding-left: 16px;
  padding-right: 16px;
}
```

![Screenshot from a smaller window with padding](../../images/08_css_grid_14_04_screenshot_from_a_smaller_window_with_padding.png)

Notice that our meerkat photo isn't actually full-bleed anymore. This is actually kind of a tricky problem: how do we give standard children a bit of breathing room without affecting `.full-bleed` ones?

We can have our cake and eat it too by using *negative margin* on the full-bleed children:

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns:
      1fr
      min(30ch, 100%)
      1fr;
    padding-left: 16px;
    padding-right: 16px;
  }
  .wrapper > * {
    grid-column: 2;
  }
  .full-bleed {
    grid-column: 1 / -1;
    margin-left: -16px;
    margin-right: -16px;
  }
</style>

<main class="wrapper">
  <h1>Some Heading</h1>
  <p>
    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
  </p>
  <div class="full-bleed">
    <img
      alt="a satisfied-looking cute meerkat"
      src="https://courses.joshwcomeau.com/cfj-mats/meerkat.jpg"
      class="meerkat"
    />
  </div>
  <p>
    It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
  </p>
</main>
```

Our container has 16px of padding, but our full-bleed children will undo that, using the negative margin trick we saw [way back in Module 1](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/07-margin#stretched-content)!

The only problem with this approach is that there's an *implicit dependency* between the parent's padding and the child's margin. Later, we may wish to tweak the parent's padding, and forget to update the margin, breaking the layout.

We can address this with CSS variables:

```css
.wrapper {
  --breathing-room: 16px;

  display: grid;
  grid-template-columns:
    1fr
    min(30ch, 100%)
    1fr;
  padding-left: var(--breathing-room);
  padding-right: var(--breathing-room);
}
.wrapper > * {
  grid-column: 2;
}
.full-bleed {
  grid-column: 1 / -1;
  margin-left: calc(
    var(--breathing-room) * -1
  );
  margin-right: calc(
    var(--breathing-room) * -1
  );
}
```

With this variable, there's no way to tweak the padding without also updating the margin.

> Getting fancy with calc
>
> The approach shown above was suggested by Discord user TheKayser. I've amended this lesson because I much prefer their approach to my original one!
>
> If you're curious, though, here's how I solved it initially:
>

>
> Here's how this works:
>
> - I add 16px of horizontal gap between columns. This effectively creates gutters around the center column
> - To prevent a scrollburglar from popping up, I reduce the width of the center column by 32px, the total size of the gutters
>
> Both approaches work well, but this latter approach feels a little too “clever”. And when it comes to real-world production code, “clever” is rarely a good thing.
