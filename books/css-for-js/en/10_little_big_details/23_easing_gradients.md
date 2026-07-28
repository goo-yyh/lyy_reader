# Easing Gradients

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/05.04-easing-gradients

Remember how [in Module 8](https://courses.joshwcomeau.com/css-for-js/08-animations/02-transitions#timing-functions), in the context of the CSS `transition` property, we talked about timing functions like linear and ease-out?

Those timing functions refer to how a value should be interpolated *over time*. But those same functions can also refer to how to interpolate something **over space**.

Let's imagine we're moving a box by 100px over 10 seconds. In a linear timing function, it will move by 10px every second.

Now, let's imagine we're drawing a gradient from a hue of 0 degrees, to a hue of 40 degrees, over 10rem. In a linear timing function, the color changes by 4 degrees every rem.

![Visualization of the gradient changing colors](../../images/10_little_big_details_23_01_visualization_of_the_gradient_changing_colors.svg)

But just like we can choose a different timing function for motion, we can also choose a different timing function for gradients!

Here's what this looks like. Play around with the different options to get a feel for it:

Timing Function

linear (default)

ease

ease-in

ease-out

ease-in-out

linear (default)

No matter which timing function you choose, the start and end colors remain constant. We're adjusting how the two colors are mixed in-between.

This turns the corner from "interesting" to "practical" when we apply it to an overlay gradient:

![Two upside-down dog heads](../../images/10_little_big_details_23_02_two_upside_down_dog_heads.jpg)

“

Dogs From Above

”

Timing Function

linear (default)

ease-in-out

ease-in

ease-out

ease

linear (default)

As with motion, a `linear` timing function produces an abrupt, artificial effect. When we apply `ease-in-out`, the gradient becomes smooth and organic. No more harsh line at the top!

### Using easing gradients

Unfortunately, easing gradients aren't a part of the CSS language yet (though there [is an active proposal for it!](https://github.com/w3c/csswg-drafts/issues/1332)).

In the future, hopefully we'll be able to specify them as easily as this:

```css
.box {
  background-image: linear-gradient(
    to bottom,
    hsla(330, 100%, 45%, 1),
    ease-in-out,
    hsla(210, 100%, 45%, 1)
  );
}
```

In the meantime, we'll use a tool that will simulate these timing functions by generating *a bunch* of color stops:

```css
.box {
  /* Simulated "ease-in-out": */
  background-image: linear-gradient(
    to bottom,
    hsl(330, 100%, 45.1%) 0%,
    hsl(331, 89.25%, 47.36%) 8.1%,
    hsl(330.53, 79.69%, 48.96%) 15.5%,
    hsl(328.56, 70.89%, 49.96%) 22.5%,
    hsl(324.94, 63.52%, 50.4%) 29%,
    hsl(319.21, 54.99%, 50.3%) 35.3%,
    hsl(310.39, 46.14%, 49.68%) 41.2%,
    hsl(296.53, 39.12%, 49.7%) 47.1%,
    hsl(280.63, 42.91%, 53.43%) 52.9%,
    hsl(265.14, 47.59%, 56.84%) 58.8%,
    hsl(250.13, 52.52%, 59.88%) 64.7%,
    hsl(235.88, 59.2%, 60.91%) 71%,
    hsl(225.81, 68.23%, 57.85%) 77.5%,
    hsl(218.93, 74.97%, 54.21%) 84.5%,
    hsl(213.89, 79.63%, 49.97%) 91.9%,
    hsl(210, 100%, 45.1%) 100%
  );
}
```

The tool I use is this [web-based tool by Andreas Larsen](https://larsenwork.com/easing-gradients/#editor). If you use PostCSS, there's a [plugin](https://github.com/larsenwork/postcss-easing-gradients) you can use as well.

![Screenshot of the linked tool](../../images/10_little_big_details_23_03_screenshot_of_the_linked_tool.png)

It's a small detail, but upgrading to easing gradients can really make a product feel polished.

> A caveat with this tool
>
> The tool produces a CSS snippet that looks like this:
>
> ```css
> .forNow {
>   linear-gradient(
>     ...
>   );
> };
> ```
>
> Curiously, this snippet is incomplete. `linear-gradient` is a value, but it's missing the property!
>
> Update it to use `background-image`:
>
> ```css
> .forNow {
>   background-image: linear-gradient(
>     ...
>   );
> };
> ```
