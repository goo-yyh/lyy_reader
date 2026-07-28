# Grid Dividers

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/11-grid-dividers

Let's imagine that you're using CSS Grid to create a magazine layout, with 1 large featured story and two smaller stories below:

Right as you're ready to ship it, the lead designer pings you on Slack: “Hi yuyuehui — Hate to do this to you, but the design just got updated”.

Here's the new design:

![The same layout, but with borders around each grid child](../../images/08_css_grid_10_01_the_same_layout_but_with_borders_around_each_grid_child.png)

Specifically, design wants us to add hot pink borders in-between each article, to add a bit of cosmetic *panache*.

If you'd like, you can spend a few minutes tinkering with this challenge. The hot-pink color has been provided in a CSS variable, `--hot-pink`.

It's a tricky problem because there isn't any way to make the grid lines visible — even if we could, it wouldn't be exactly what we want, since some children span multiple rows/columns.

We can solve this using background colors though!

Here's the approach we'll take:

Grid background![](../../images/08_css_grid_10_02_dividers_layer_back.png)Grid children![](../../images/08_css_grid_10_03_dividers_layer_front.png)

The grid children are given a background color that matches the page's background. The grid container is given a hot-pink background, but it only shows in the small spaces between and around the grid children.

Here's the code:

```html
<style>
  .wrapper {
    --hot-pink: hsl(340deg 100% 50%);
    display: grid;
    grid-template-columns: 1fr 1fr;
    padding: 2px;
    gap: 2px;
    background-color: var(--hot-pink);
  }
  
  .story {
    background-color: white;
    padding: 24px;
  }
</style>

<div class="wrapper">
  <article class="featured story">
    <img src="https://courses.joshwcomeau.com/cfj-mats/meerkat.jpg" alt="A curious meerkat pops up" />
    <h2>
      Study: Meerkats unseat dolphins as nature's smartest animal
    </h2>
    <p>
      Meanwhile, humans come in 4th, right after the surprisingly-wiley platypus.
    </p>
  </article>
  <article class="story">
    <img src="https://courses.joshwcomeau.com/cfj-mats/night-sky.jpg" alt="A vibrant shot of the night sky" />
    <h2>
      The Search for Extra-Terrestrial Life
    </h2>
    <p>
      In Ukraine, a team of dedicated interdisciplinary professionals work to answer one of history's longest unanswered questions: what's going on, up there?
    </p>
  </article>
  <article class="story">
    <img src="https://courses.joshwcomeau.com/cfj-mats/wall-art.jpg" alt="A colorfully-lit hallway" />
    <h2>
      The TIFF's Must-Watch List
    </h2>
    <p>
      As the Toronto International Film Festival picks up, 5 intrepid reporters will dedicate the week to watching every available film. At the top of the list so far: “Ephemeral Hallway”.
    </p>
  </article>
</div>
```

## Inset borders

The approach above was suggested by Discord user `RebeccaB`, and in general it's a *way* better approach than the one I originally used!

The only issue with this approach is that it's a little bit less flexible. For example, it won't work if we want our inner borders to be "inset", not reaching the edge of the container:

![The same magazine layout, but with gaps between the inner borders](../../images/08_css_grid_10_04_the_same_magazine_layout_but_with_gaps_between_the_inner_borders.png)

`RebeccaB`'s background-color approach won't work here, since the borders aren't contiguous!

Here's how we can solve this new problem:

- We'll add a large amount of padding to the overall container, since no border reaches the edge
- We'll selectively add borders to specific grid children. For example, that first featured story will have a border along its bottom edge.
- We'll use padding to increase the distance between borders, making sure that we apply padding "proportionally".

Here's what that looks like in code:

```html
<style>
  .wrapper {
    --hot-pink: hsl(340deg 100% 50%);
    display: grid;
    grid-template-columns: 1fr 1fr;
    border: 2px solid var(--hot-pink);
    padding: 24px;
  }
  
  .featured.story {
    padding-bottom: 24px;
    margin-bottom: 24px;
    border-bottom:
      2px solid var(--hot-pink);
  }
  
  .story:nth-of-type(2n) {
    padding-right: 24px;
    border-right:
      2px solid var(--hot-pink);
  }
  .story:nth-of-type(2n + 3) {
    padding-left: 24px;
  }
</style>

<div class="wrapper">
  <article class="featured story">
    <img src="https://courses.joshwcomeau.com/cfj-mats/meerkat.jpg" alt="A curious meerkat pops up" />
    <h2>
      Study: Meerkats unseat dolphins as nature's smartest animal
    </h2>
    <p>
      Meanwhile, humans come in 4th, right after the surprisingly-wiley platypus.
    </p>
  </article>
  <article class="story">
    <img src="https://courses.joshwcomeau.com/cfj-mats/night-sky.jpg" alt="A vibrant shot of the night sky" />
    <h2>
      The Search for Extra-Terrestrial Life
    </h2>
    <p>
      In Ukraine, a team of dedicated interdisciplinary professionals work to answer one of history's longest unanswered questions: what's going on, up there?
    </p>
  </article>
  <article class="story">
    <img src="https://courses.joshwcomeau.com/cfj-mats/wall-art.jpg" alt="A colorfully-lit hallway" />
    <h2>
      The TIFF's Must-Watch List
    </h2>
    <p>
      As the Toronto International Film Festival picks up, 5 intrepid reporters will dedicate the week to watching every available film. At the top of the list so far: “Ephemeral Hallway”.
    </p>
  </article>
</div>
```

`story:nth-of-type(2n)` selects the "extra-terrestrial" story, and any other stories that would fall into the first column (after the featured story). We give it 24px of right padding, and a border.

The stories in the second column are selected with `story:nth-of-type(2n + 3)`, and they're given a symmetrical amount of left padding, so that both columns are equidistant from the border.

This approach feels a bit like solving a puzzle; we need to find a strategy for placing borders/padding around individual children that creates the *illusion* of an inner grid border.

In most cases, it's better to go with the simpler background-color approach, described earlier in this lesson. But when we need an extra amount of precision, this approach can provide much more flexibility.

> Weird math
>
> The `nth-of-type` math can be a bit hard to understand.
>
> If we had written `nth-of-type(2n)`, we would have selected every other child. Because we only have 3 children in this case, `2n` would have selected the middle child (“Extra-Terrestrial Life”).
>
> When we add a number (`2n + 3`), we specify an offset. Instead of counting every other child from the very beginning, we start counting every other child from the 3rd item onwards.
>
> In a vanilla HTML/CSS context, these selectors are very powerful. Honestly, though, they don't feel as relevant to me when working in the context of a component-driven framework like React.
>
> Here's how I might solve this problem instead:
>
> ```jsx
> function Story({ data, index }) {
>   const needsLeftPadding = index >= 2 && index % 2 === 0;
>
>   return (
>     <article
>       style={{
>         paddingLeft: needsLeftPadding ? 24 : 0,
>       }}
>     >
>       {data.children}
>     </article>
>   );
> }
> ```
>
> In JavaScript, indexes start at `0` instead of `1`, so `index >= 2` matches the 3rd item and above. Then we check for even numbers with `index % 2 === 0`.
>
> Both approaches are equally valid, so it really comes down to personal taste. There aren't any substantive differences between the two approaches in terms of performance or usability.
