# Color Manipulation

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/01.01-color-manipulation

A good chunk of CSS filters manipulate color in some way.

If you've used image-editing software like Photoshop before, many of these filters will seem familiar.

Here are some examples:

These color-manipulating filters take a percentage. For example, `brightness` has a default value of `100%`, and we can either make it less bright or more bright:

We can apply multiple filters to the same element by space-separating them:

```css
.image {
  filter:
    brightness(120%)
    contrast(110%)
    grayscale(50%);
}
```

These color-manipulation filters are often used on images, but they work with any DOM nodes!

In this example, we crank up the brightness on hover, using `transition` to animate the effect:

```html
<style>
  .btn {
    /* background: linear-gradient(
      to top,
      hsl(260deg 80% 40%),
      hsl(260deg 80% 50%)
    ); */
    transition: filter 600ms;
  }
  .btn:hover, .btn:focus {
    transition: filter 250ms;
    filter: brightness(150%);
  }
</style>

<button class="btn">
  Push me
</button>
```

The effect is similar to animating `background-color`, but more flexible, since it works with gradients and background images as well.

It can also be more performant, because `filter` is hardware-accelerated in some browsers*.

## Hue rotation

The `hue-rotate` filter function is interesting: it shifts the color of every pixel in the element.

When we hover over the button, let's mix in some more red:

Our background gradient has a hue of `260deg`. Applying `hue-rotate(60deg)` increases the hue of all colours by 60deg, leading to a background gradient with a hue of 320deg.

![Color wheel, showing a 60-degree increase](../../images/10_little_big_details_03_01_color_wheel_showing_a_60_degree_increase.png)

> Color-rotated emoji
>
> Google engineer Surma recently [shared a neat discovery](https://twitter.com/DasSurma/status/1420831971828195328) — The `hue-rotate` filter can be used to change the colors of emoji!
>
> For example:
>

>
> This is a neat trick, though it's worth remembering that every operating system (and some apps!) will have their own emoji set, and they won't always be the same color. You can use sites like [Emojipedia](https://emojipedia.org/star/) to see screenshots of the same emoji across different environments.
