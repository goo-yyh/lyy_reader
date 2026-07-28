# Scroll Snapping

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/10.02-scroll-snapping

Let's suppose that we're implementing a mobile design based around the idea of swiping side-to-side with your thumb:

We start by creating a container element with `overflow: auto`, and stuffing it with full-width elements:

This works, but it's loosey-goosey. With the standard momentum-based scrolling, we're flying all over the place:

We want to implement *scroll snapping*, so that when the user stops scrolling, the scroll automatically shifts so that the nearest element is fitted to the screen.

Fortunately, these days, we can do this in a couple lines of CSS!

> Browser support
>
> CSS scroll-snapping is [surprisingly well-supported](https://caniuse.com/css-snappoints) — it exists in all modern browsers, and is even partially supported in IE!
>
> Similar to CSS Grid, Internet Explorer implements an older version of the scroll-snapping spec. We won't be covering the old way in this lesson. In most cases, scroll-snapping is a progressive enhancement, and not something we *need* universal support for.

## Implementation

There are two primary scroll-snap properties:

- scroll-snap-type
  
  — this controls the direction and precision of the scroll snapping.
- scroll-snap-align
  
  — this controls which part of the child we want to snap.

Here's how these properties get used:

```html
<style>
  .wrapper {
    scroll-snap-type: x mandatory;
  }
  .box {
    scroll-snap-align: start;
  }
</style>
<div class="wrapper">
  <div class="box one">
    First Box
  </div>
  <div class="box two">
    Second Box
  </div>
  <div class="box three">
    Third Box
  </div>
  <div class="box four">
    Fourth Box
  </div>
</div>
```

> Not working for you?
>
> If you aren't experiencing scroll-snapping in this playground, it's likely that the playground's iframe is interfering with it!
>
> You might need to click inside the "Result" pane to focus the inner document, within the iframe.
>
> If that still doesn't work, you can try it out [in a real document](https://2kvzj2.csb.app/), outside of an iframe.

`scroll-snap-type` goes on the parent, and we control which axis we want to snap to. We also need to give it a "precision", either `mandatory` or `proximity`.

`mandatory` means that the element will *always* snap, no matter what. If the element has been scrolled by 49%, it will snap back to the beginning. If it's 51%, it'll jump to the next one:

`proximity` is more subtle, and it only triggers a snap when the user is near a snap point:

What exactly does "near" mean, in this case? The specific heuristics are controlled by the browser. We can't control where the threshold is.

The second property is `scroll-snap-align`. This property lets us set the snap point for the children. In this case, we chose `start`, since we want the left edge of the element to snap to the left edge of the container.

In other situations, we may wish to snap to the center of the element. Center snap alignment helps when we want to see "previews" of sibling elements on either side:

```html
<style>
  .wrapper {
    scroll-snap-type: x mandatory;
    padding: 32px;
  }
  .box {
    margin-left: 16px;
    margin-right: 16px;
    min-width: calc(100% - 32px);
    scroll-snap-align: center;
  }
</style>
<div class="wrapper">
  <div class="box one">
    First Box
  </div>
  <div class="box two">
    Second Box
  </div>
  <div class="box three">
    Third Box
  </div>
  <div class="box four">
    Fourth Box
  </div>
</div>
```

In the playground above, with `scroll-snap-align: center`, each element has an anchor in the very middle, and that anchor snaps to the center of the parent container:

Compare this to `scroll-snap-align: start`, where the anchor is on the left edge of the element, snapping to the left edge of the container:
