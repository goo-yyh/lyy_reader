# Color

Source: https://courses.joshwcomeau.com/css-for-js/00-recap/05-color

Color in CSS is a *huge* topic, and one that we'll revisit throughout this course. We'll learn how to do lots of phenomenal things with color. But for now, we'll focus on the basics.

We can adjust the text color of a specified element using the `color` property:

```css
strong {
  color: red;
}
```

## Color formats

CSS includes many different ways to represent color.

A lot of developers use hex codes (`#FF0000`), but I believe there are better options!

Let's see what those options are.

> **Prefer a text format?**
>
> The video below explores how 4 different color formats work. If you'd prefer to read an interactive article on the same subject, check out my blog post, [Color Formats in CSS](https://www.joshwcomeau.com/css/color-formats/).

> Video skipped.

> **Modern color formats**
>
> Towards the end of this video, I mention that there are newer, perceptually-uniform color formats like LAB and LCH, but that they aren’t widely supported yet. Since recording this video, support has gotten much better; as of November 2025, support is [sitting around 92%](https://caniuse.com/wf-oklab).
>
> The best color format we have today, in my opinion, is `oklch()`. It’s perceptually uniform and it supports a broader range of colors on wide-gamut displays. That said, I still find myself using `hsl()` most of the time. It uses percentages for lightness and saturation, which is a lot more intuitive than the “unbounded” values used in LCH. And while 92% is pretty darn good for browser support, I don’t really want 1 in 12 users to be deprived of colors!
>
> We *can* supply fallback values in HSL, but honestly, unless the design uses *really* vibrant colors, it feels like too much of a hassle to be worthwhile. Here’s how we can do this using feature queries:
>
> ```css
> .vibrant-element {
>   /* Fallback color using HSL: */
>   background: hsl(340deg 100% 50%);
>
>   /* Vibrant color using oklch: */
>   background: oklch(0.65 0.25 3);
> }
> ```

As mentioned, my favourite color format is HSL (Hue/Saturation/Lightness). You can play with the color picker from the video below, to build an intuition for it!

**How to use:** Click/tap and drag on the two handles to tweak the color. If you're not using a pointer device, you can focus the handle and use the arrow keys instead.

```css
.box {
  background-color: hsl(0deg 100% 50%)
}
```

You can use HSL colors anywhere you'd normally put a hex code:

```css
.colorful-thing {
  color: hsl(200deg 100% 50%);
  border-bottom: 3px solid hsl(100deg 75% 50%);
}
```

The first number has the `deg` suffix since it's in degrees (from 0° to 360°), and the next two numbers are percentages (from 0% to 100%).

## Transparency

Certain color formats allow us to supply an additional value for the *alpha channel*.

This is a measure of opacity. At 1 (default), the color is fully opaque and solid. At 0, the color is invisible. We can specify decimal values to create a semi-transparent color.

Here's how we represent this in HSL:

```html
<style>
  .first.box {
    background-color: hsl(340deg 100% 50% / 1);
  }
  .second.box {
    background-color: hsl(340deg 100% 50% / 0.75);
  }
  .third.box {
    background-color: hsl(340deg 100% 50% / 0.5);
  }
  .fourth.box {
    background-color: hsl(340deg 100% 50% / 0.25);
  }
</style>

<div class="first box"></div>
<div class="second box"></div>
<div class="third box"></div>
<div class="fourth box"></div>
```

> **What's the deal with the slash?**
>
> Many students have asked about this funky syntax; why is there a slash in the `hsl` function??
>
> The `/` character is becoming a more common pattern in modern CSS. It isn't about *division*, it's about *separation*. The slash allows us to create groups of values. The first group is about the color. The second group is about its opacity.
>
> Later, we'll see how the same syntax [can be used with border-radius](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02-radius#full-shorthand-syntax) to separate horizontal and vertical radius values. It's also used in CSS Grid, when an element [spans multiple rows or columns](https://courses.joshwcomeau.com/css-for-js/07-css-grid/08-tracks-and-lines).

> **Browser support**
>
> This "version" of HSL color is part of a 2016 revision to how colors work in CSS. It enjoys wide browser support, but will *not* work in Internet Explorer.
>
> If your project supports IE, you'll need to use a slightly different syntax:

### Background colors

The `color` property only affects the color of the text. If we want to set a color to the element's background, we can use the `background-color` property.

Here's how we can create a "highlighter" effect:

```html
<style>
  em {
    background-color: hsl(50deg 100% 50%);
  }
</style>

<p>
  This is a paragraph with a
  <em>highlighted section</em>.
</p>
```

Later, we'll see how we can pass images and gradients to be used instead of solid colors, and all of the cool things we can do with them!
