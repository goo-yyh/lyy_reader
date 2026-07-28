# Linear Gradients

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/05.01-linear-gradients

If we provide two colors to `linear-gradient`, it will interpolate between them, starting from the top and going down:

If we want the gradient to run at a different angle, we can pass that as an optional first argument:

Somewhat confusingly, the default angle for gradients is `180deg`. If we set it to `0deg`, the gradient would run from the bottom to the top.

As a neat bit of sugar, we can also specify cardinal directions with the `to` keyword:

```css
.box {
  background-image: linear-gradient(to right, color1, color2);
  /* Is equivalent to: */
  background-image: linear-gradient(90deg, color1, color2);
}
```

We can pass more than two colors, to create richer gradients:

```html
<style>
  .box {
    width: 200px;
    height: 200px;
    border: 3px solid;
    background-image: linear-gradient(
      90deg,
      deeppink,
      red,
      coral,
      gold,
      white
    );
  }
</style>

<div class="box"></div>
```

Gradients have "color stops", points along the spectrum where the color is fully applied. By default, these colors will be equidistant:

![The gradient from above, with 5 labels showing the color stops at 0%, 25%, 50%, 75%, and 100%](../../images/10_little_big_details_20_01_the_gradient_from_above_with_5_labels_showing_the_color_stops_at_0_25_50_75_and.png)

We can change their placement, though, using percentages:

```html
<style>
  .box {
    width: 200px;
    height: 200px;
    border: 3px solid;
    background-image: linear-gradient(
      90deg,
      deeppink,
      red 10%,
      coral 20%,
      gold 30%,
      white
    );
  }
</style>

<div class="box"></div>
```

We can use color stops to do something pretty neat and unexpected: we can create *sharp lines* by positioning the stops very close together:

```html
<style>
  .box {
    width: 200px;
    height: 200px;
    border: 3px solid;
    background-image: linear-gradient(
      90deg,
      deeppink 0% 10%,
      red 10% 20%,
      coral 20% 30%,
      gold 30% 40%,
      white 40%
    );
  }
</style>

<div class="box"></div>
```

In this case, I’m specifying *two* percentages for each stop; for example, `deeppink` will span from 0% to 10%. This is effectively semantic sugar for doubling each color stop, like this:

```css
.box {
  background-image: linear-gradient(
    90deg,
    /* Add a stop for deeppink at 0% *and* 10%: */
    deeppink 0%,
    deeppink 10%,
    /* Same thing for all the other colors... */
    red 10%,
    red 20%,
    coral 20%,
    coral 30%,
    gold 30%,
    gold 40%,
    white 40%
  );
```

## Gradient hints

In addition to color *stops*, we also have color *hints*. A color hint allows us to move the midpoint between two colors:

```html
<style>
  .box.one {
    background-image: linear-gradient(
      deeppink,
      20%,
      gold
    );
  }
  .box.two {
    background-image: linear-gradient(
      deeppink,
      80%,
      gold
    );
  }

  .box {
    width: 200px;
    height: 200px;
    border: 3px solid;
    margin: 16px;
  }
</style>

<div class="box one"></div>
<div class="box two"></div>
```

Both boxes are transitioning between the same two colors, but the effect is quite different!

Normally, the midpoint between two colors is halfway through the space between color stops. Hints allow us to shift that midpoint:

![Visualization showing how the hint affects the gradient](../../images/10_little_big_details_20_02_visualization_showing_how_the_hint_affects_the_gradient.png)

> Browser support
>
> In general, linear gradients have been around for a very long time, and they work in every conceivable browser.
>
> Gradient hints are relatively new; they're supported in all major browsers, but not Internet Explorer.
