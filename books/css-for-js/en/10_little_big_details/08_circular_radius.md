# Circular Radius

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02.02-circular-radius

Let's say that we want to produce this sort of rounded corner:

**Try resizing this element** to see how the corners behave as the shape changes. You should be able to resize by dragging the bottom-right corner (on desktop).

The cool thing about this element is that its corners are always symmetrical and circular. They never stretch into ovals.

By contrast, check out this example, which produces an oval unless the element is a perfect square:

If we know the exact width and height of the element, we can set the `border-radius` to half of that amount. But what if the container size is dynamic, as it is here?

There's a hacky-yet-simple fix for this—pick a *very very large* number:

Here's why this works: the `border-radius` algorithm has a built-in limit: it won't allow the corners to grow so large that they run into each other.

If our element is 200×100, each corner will have a maximum radius of `50px`. It's mathematically impossible for them to grow larger:

border-radius

It doesn't matter how high we set the number; if the number is bigger than 50, it won't make a difference, because the corners just can't grow anymore. They run into each other.

Why not just set it to 50px, then? Well, 50px is only the magic number if our container is 100px tall. If the container is 1000px by 800px, the magic number would be 400px.

That's why I chose 5000px; it's unrealistically huge. It'll produce the result I want even when applied to a relatively large element.

## Asymmetric circles

Alright, one more puzzle: what if we wanted to create this sort of shape?

Like before, our corners are circular, and they scale with the element as it changes size and shape. Except this time, they aren't symmetrical; the top corners are 5x larger than the bottom ones.

We can do this by picking large, asymmetrical values:

```html
<style>
  .card {
    width: 200px;
    height: 100px;
    border: 3px solid hsl(225deg, 12%, 40%);
    border-radius: 5000px 5000px 1000px 1000px;
  }
</style>

<article class="card"></article>
```

When given way-too-large values, the browser will clamp them, and do its best to preserve the ratio between them. In effect, it's treated like `flex-grow` numbers, rather than absolute pixel values*.

We can see how this algorithm works out here:

Top radius

Bottom radius

The moment the two corners touch, when the combined radiuses exceed the element's height, the pixel value becomes hypothetical.

This behavior is [described in the specification](https://www.w3.org/TR/css-backgrounds-3/#corner-overlap), and faithfully implemented by all browsers! So you can use this trick without worrying that you're relying on an unspecified hack.

## Using vmax instead

Discord user Micha shared a pretty cool modern way to accomplish this. Instead of picking an arbitrary enormous number, we can use `100vmax`:

```html
<style>
  .card {
    border-radius: 100vmax;
  }
</style>

<div class="card"></div>
```

As we learned [earlier in the course](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/11-viewport-units), the `vmax` unit will switch between `vw` (Viewport Width) and `vh` (Viewport Height), depending on which one is bigger. Essentially, each `vmax` unit is equal to 1% of the window width when in landscape orientation, and 1% of the window height when in portrait orientation.

By setting the corner radius to 100% of the viewport’s largest size, we guarantee that it'll be bigger than the element could be, as long as the element is smaller than the viewport itself.

Ultimately, it's the same thing as setting `border-radius: 10000px`, but it feels a bit less hacky to me.
