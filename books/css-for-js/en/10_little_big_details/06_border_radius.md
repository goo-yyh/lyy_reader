# Border Radius

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02-radius

As we've seen, the `border-radius` property lets us round the corners of our boxes:

Like so much in CSS, this property *appears* simple, but we've only seen the tip of the iceberg. We can do some pretty cool things with `border-radius`!

## Percentages

Have you ever tried to use a percentage border-radius on a non-square element?

The result is a bit funky:

To understand what's going on here, we need to dig a bit deeper into how this property works.

The `border-radius` property is actually a shorthand for 4 distinct CSS properties:

- border-top-left-radius
- border-top-right-radius
- border-bottom-right-radius
- border-bottom-left-radius

Each of these properties accepts *two values*: the horizontal radius, and the vertical radius.

Check out what happens if I pass two distinct values for the top-left corner:

```html
<style>
  .card {
    width: 300px;
    height: 150px;
    background: white;
    border-top-left-radius: 40px 20px;
  }
</style>

<article class="card"></article>
```

The first value is used as the horizontal radius for an ellipse. The second value is used as the vertical radius:

![The above playground, with a visual ellipse to show the corner](../../images/10_little_big_details_06_01_the_above_playground_with_a_visual_ellipse_to_show_the_corner.svg)

This is how `border-radius` works under-the-hood. When we pass a value like `32px`, that single value is used 8 times:

![The above playground, with a visual ellipse to show the corner](../../images/10_little_big_details_06_02_the_above_playground_with_a_visual_ellipse_to_show_the_corner.svg)

Here's where it gets weird: when we use a percentage, the horizontal radius will be based on the width, and the vertical radius will be based on the height.

For example, here's the corner resulting from `border-radius: 25%`:

![The above playground, with a visual ellipse to show the corner](../../images/10_little_big_details_06_03_the_above_playground_with_a_visual_ellipse_to_show_the_corner.svg)

Here's how to think about it: the ellipse will be proportional to the element itself. If our element has a width of 300px and a height of 150px, it will have an aspect ratio of 2:1. When we use a single percentage value for `border-radius`, it produces an ellipse with the same aspect ratio.

If we set `border-radius` to `50%`, something special happens.

If the radius is 50%, that means the diameter is 100%. So we wind up with an ellipse that is the same width and height as the element itself. As a result, our shape becomes an ellipse:

![The above playground, with a visual ellipse to show the corner](../../images/10_little_big_details_06_04_the_above_playground_with_a_visual_ellipse_to_show_the_corner.svg)

## Full shorthand syntax

So we've seen how `border-radius` actually takes 8 separate values: there are 4 corners, and each corner can specify a horizontal *and* vertical radius.

We can pass all 8 values to the `border-radius` shorthand with our friend, the `/` delimiter:

```css
.box {
  border-radius: 10% 20% 30% 40% / 50% 60% 70% 80%;
}
```

The first 4 numbers are all *horizontal radiuses*. We specify them in clockwise order, starting from the top-left corner.

The last 4 numbers are the *vertical radiuses*, also specified in clockwise order from the top-left.

If only the first 4 numbers are provided, they're copied over to the last 4:

```css
.box {
  /* These two declarations are equivalent: */
  border-radius: 10% 20% 30% 40%;
  border-radius: 10% 20% 30% 40% / 10% 20% 30% 40%;
}
```

And if only a single value is provided, it's copied over to all 8 values:

```css
.box {
  /* These two declarations are equivalent: */
  border-radius: 100px;
  border-radius: 100px 100px 100px 100px / 100px 100px 100px 100px;
}
```

## Blobby shapes

By using all 8 border-radius values, we can create some pretty nifty blobby shapes!

Check out [this neat tool by 9Elements](https://9elements.github.io/fancy-border-radius):

By dragging the handles along the perimeter, we can customize the specific shape for our element. Once we have a value we're satisfied with, we can copy/paste the CSS into our application!

[Visit “Fancy Border Radius”](https://9elements.github.io/fancy-border-radius)

(Unfortunately, this tool doesn't support keyboard interactions, and requires a pointer device to use.)
