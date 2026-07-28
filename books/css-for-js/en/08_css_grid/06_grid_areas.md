# Grid Areas

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/07-grid-areas

The killer feature of CSS Grid, in my opinion, is the ability to name regions of the grid, and assign elements to them.

In this video, we learn about `grid-template-areas` and `grid-area`:

> Video skipped.

> Correction
>
> In the video above, we see the following declaration:
>
> ```css
> .wrapper {
>   grid-template-rows: 80px 2fr;
> }
> ```
>
> There's nothing explicitly wrong here, but there *is* something a bit strange: why am I setting `2fr` here?
>
> The answer is: it was a mistake 😅. An earlier version of this playground used fractional units for *both* rows. When I updated the first row to use pixels, I forgot to change the second.
>
> As we saw in the [Grid Construction lesson](https://courses.joshwcomeau.com/css-for-js/07-css-grid/05-grid-construction), the `fr` unit allows us to specify how rows/columns share extra space, similar to the `flex-grow` property in Flexbox. When we only have *one* child using the `fr` unit, it'll consume all of the extra space, regardless of whether it's set to `2fr`, `1fr`, or `10000fr`.
>
> And so, the most conventional thing is to use `1fr`, like this:
>
> ```css
> .wrapper {
>   grid-template-rows: 80px 1fr;
> }                       /* ↑↑↑ */
> ```

Here's the code from the video:

```html
<style>
  .wrapper {
    display: grid;
    grid-template-areas:
      'sidebar header'
      'sidebar main-content';
    grid-template-columns: 250px 1fr;
    grid-template-rows: 80px 1fr;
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
