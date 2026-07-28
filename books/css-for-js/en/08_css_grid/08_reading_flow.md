# Reading Flow

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/08.01-reading-flow

In the past couple of lessons, we’ve seen a few different ways that children can be laid out within a grid:

- Using a named area (eg.
  
  grid-area: header
  
  )
- Using row/column assignments (eg.
  
  grid-column: 2 / 4
  
  )
- Using automatic placement (eg.
  
  grid-auto-flow: row dense
  
  )

All of these options have the potential to cause the grid children to be arranged in an order that *doesn’t* match their order in the DOM. There’s no guarantee that the element’s order in the HTML markup will match the visual order on-screen.

This isn’t a problem for most users, but let’s consider how this can affect folks who navigate using the keyboard. **Try tabbing between the buttons below:**

Here’s what you should see:

Keyboard users expect tab navigation to follow a logical sequence, from left to right and from top to bottom. In this case, I think the tab order should be D → C → A → B, but instead, it follows the order specified in the markup:

```html
<button class="btn one">A</button>
<button class="btn two">B</button>
<button class="btn three">C</button>
<button class="btn four">D</button>
```

Having the focus hop all over the place like this is super confusing and disorientating. A rough analogy for mouse users would be if scrolling went in the opposite direction for part of the page.

In this particular case, the solution is pretty straightforward: we can re-arrange the DOM nodes so that they match the visual order. Here’s what that looks like:

```html
<!-- ✂️ Styles have been moved to /styles.css -->

<div class="wrapper">
  <!-- 👇 Rearranged DOM nodes: -->
  <button class="btn four">D</button>
  <button class="btn three">C</button>
  <button class="btn one">A</button>
  <button class="btn two">B</button>
</div>
```

But what if we *can’t* solve this problem by re-arranging the DOM nodes?

For example, suppose we have a responsive design that changes layout based on the viewport size:

```html
<style>
  /*
    On mobile, all three children stack vertically:
  */
  .wrapper {
    display: grid;
    grid-template-areas:
      'header'
      'sidebar'
      'main-content';
    grid-template-columns: 1fr;
    grid-template-rows: 80px 1fr 1fr;
  }
  
  /* On desktop, the layout shifts: */
  @media (min-width: 450px) {
    .wrapper {
      grid-template-areas:
        'sidebar header'
        'sidebar main-content';
      grid-template-columns: 250px 1fr;
      grid-template-rows: 80px 1fr;
    }
  }

  aside {
    grid-area: sidebar;
  }
  header {
    grid-area: header;
  }
  main {
    grid-area: main-content;
  }
</style>
<div class="wrapper">
  <aside>Aside</aside>
  <header>Header</header>
  <main>Main</main>
</div>
```

On larger screens, the `<aside>` comes first in the visual order, but on smaller screens, `<header>` comes first. We can’t match the DOM order to the visual order because the visual order changes based on the window width.

Here’s another example: what if we set `grid-auto-flow: row dense`? As we saw at the end of the previous lesson, this declaration will cause the grid algorithm to rearrange the grid children to avoid gaps, changing the visual order dynamically.

There are plenty of situations in CSS Grid where it’s just *not practical* to ensure that the DOM order matches the visual order of the grid children. **Fortunately, a modern CSS feature offers a solution to this long-standing problem.**

The `reading-flow` CSS property allows us to override the default tab order, to use a visual order instead. Check this out:

```html
<style>
  .wrapper {
    display: grid;
    /* 👇 The magic property 👇 */
    reading-flow: grid-rows;
  }
  
  /* ✂️ Styles have been moved to /styles.css */
</style>

<div class="wrapper">
  <!-- Back to the original problematic order: -->
  <button class="btn one">A</button>
  <button class="btn two">B</button>
  <button class="btn three">C</button>
  <button class="btn four">D</button>
</div>
```

If you’re using a supported browser, you should now see that focus goes in the right order: D → C → A → B.

In this example, I’m setting `reading-flow` to `grid-rows`, which will go from left to right through each row, from the top row to the bottom row. This property respects `writing-mode`, so the horizontal order would be flipped in a right-to-left language.

We can also use this property in Flexbox by setting it to `flex-visual`. We can even establish our *own* order by setting it to `source-order` and applying a `reading-order` integer to each child.*

In other words, `reading-flow` lets us choose how elements should be ordered when traversing through them. This applies to the tab order, but it also affects things like the order in which content will be announced for screen readers. Until now, assistive technologies relied *exclusively* on the DOM order, based on the HTML markup, when really this concern should be handled by the presentation layer, CSS.

You can learn more about `reading-flow` and the related `reading-order` property in this wonderful article from Di Zhang and Rachel Andrew:

- Use CSS reading-flow for logical sequential focus navigation

> Browser support
>
> As of December 2025, `reading-flow` is only supported in Chrome, Edge, and Opera. It’s sitting [around 71%](https://caniuse.com/wf-reading-flow) of tracked browsers on caniuse.
>
> This *feels* like the sort of feature that Safari and Firefox are likely to prioritize soon, so I’m hopeful that browser support will improve quite a bit over the next year or so.
>
> In the meantime, it’s still a good idea to try and match the DOM order to the visual order, whenever possible. In cases where we *can’t* keep the DOM order in sync with the visual order, `reading-flow` is a great progressive enhancement.
