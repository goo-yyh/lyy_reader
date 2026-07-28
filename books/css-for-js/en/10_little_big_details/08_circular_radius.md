# Circular Corners on Dynamic Boxes

`border-radius: 50%` makes each corner radius half of the box's own width and height. That produces a circle for a square, but an ellipse for a rectangle.

When a dynamic rectangle needs pill-shaped ends made from circular arcs, use a length large enough for the radii to overlap:

```html
<button class="pill" type="button">Add to collection</button>

<style>
  .pill {
    min-block-size: 2.75rem;
    padding-inline: 1.25rem;
    border: 0;
    border-radius: 9999px;
    color: white;
    background: rebeccapurple;
  }
</style>
```

The browser does not allow adjacent corner radii to overlap. If their combined size is larger than the box, it scales the radii down proportionally until they fit. On a `200px × 100px` box, an extremely large uniform radius is therefore limited to a `50px` circular end.

This is defined behavior, not an overflow accident. A very large length remains useful when the element's final dimensions are unknown.

## Percentage and length values differ

Compare the two declarations on a nonsquare box:

```css
.ellipse {
  border-radius: 50%;
}

.pill {
  border-radius: 9999px;
}
```

The percentage produces horizontal and vertical radii from different box dimensions, so its corners are elliptical. The oversized length begins with equal horizontal and vertical radii; proportional scaling preserves circular ends.

## Preserve asymmetric proportions

The same scaling rule can create a shape whose upper corners are more rounded than its lower corners:

```html
<article class="arched-card"></article>

<style>
  .arched-card {
    inline-size: min(20rem, 100%);
    block-size: 10rem;
    border: 3px solid hsl(225deg 12% 40%);
    border-radius: 5000px 5000px 1000px 1000px;
    background: hsl(225deg 30% 96%);
  }
</style>
```

When the radii need scaling, the browser applies a common factor so their relative proportions remain. Here the upper values start five times larger than the lower values, and the resulting silhouette preserves that relationship as far as the box permits.

## Choose the technique deliberately

- Use `50%` for circles and ellipses whose radii should track both box dimensions.
- Use a very large length for a pill whose end caps should remain circular.
- Use an explicit token such as `0.75rem` when the corner size should remain stable as the component grows.

`100vmax` is sometimes used instead of `9999px`, but it is only guaranteed to exceed elements that are no larger than the viewport. A fixed component token or a clearly oversized length is easier to reason about when content can extend beyond the viewport.
