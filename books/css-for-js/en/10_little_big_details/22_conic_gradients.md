# Conic Gradients

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/05.03-conic-gradients

Conic gradients are the newest member of the gradient family, and they're *nifty*.

Gradient Function

linear-gradient

radial-gradient

conic-gradient

Conic gradients are what would happen if you took a straight line with a linear gradient, and formed it into a circle:

Like our other gradient functions, this one looks pretty similar:

> Browser support
>
> Conic gradients are supported by [all major browsers](https://caniuse.com/css-conic-gradients), but not supported in Internet Explorer.

## Smoothing it out

By default, we wind up with a pretty harsh line running vertically through the top half. This is because our start and end colors are so different! Unlike the other gradient functions, we don't get a seamless blended result automatically with conic gradients.

If our gradient ends with the same color it started with, we can create a smoother effect:

```html
<style>
  .box {
    width: 200px;
    height: 200px;
    border: 3px solid;
    background-image: conic-gradient(
      deeppink,
      coral,
      gold,
      coral,
      deeppink /* <-- same color! */
    );
  }
</style>

<div class="box"></div>
```

Alternatively, we can make *all* of the lines harsh, by shifting the color stops to be adjacent.

This can be useful for creating pie charts!

```html
<style>
  .box {
    width: 200px;
    height: 200px;
    border: 3px solid;
    border-radius: 50%;
    background-image: conic-gradient(
      deeppink 0% 33.3%,
      gold 33.3% 66.7%,
      slateblue 66.7% 100%
    );
  }
</style>

<div class="box"></div>
```

## Gradient angle and position

Linear gradients are given an angle (eg. `45deg`), and radial gradients are given a position (`circle at 50% 100%`). Conic gradients take both.

The format is as follows:

```css
from <angle> at <position>
```

This format is pretty weird, but it becomes intuitive with a bit of experimentation. Try it out here:

from 0deg at 50% 50%

Angle

Horizontal Offset

Vertical Offset

**Let's get some practice.** Using this tool, can you recreate these two images?

![](../../images/10_little_big_details_22_01_conic_gradient_goal_1.png)

![](../../images/10_little_big_details_22_02_conic_gradient_goal_2.png)

> Solutions
>
> Here are the settings to recreate the two gradients shown above:
>

>
> ```
> // First gradient:
> Angle: 90deg
> Horizontal offset: 50%
> Vertical offset: 100%
>
> // Second gradient:
> Angle: 270deg
> Horizontal offset: 100%
> Vertical offset: 25%
> ```
