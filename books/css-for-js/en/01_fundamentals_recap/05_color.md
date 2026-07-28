# Color

CSS can represent colors in several coordinate systems and apply them to text, backgrounds, borders, shadows, and more. This section covers the formats and alpha syntax needed for everyday work.

We can adjust the text color of a specified element using the `color` property:

```css
strong {
  color: red;
}
```

## Color formats

CSS includes many different ways to represent color.

Hex codes such as `#ff0000` are compact, while functional notations make individual channels and optional transparency easier to read and adjust.

> **Modern color formats**
>
> `oklab()` and `oklch()` are perceptually uniform, which makes lightness changes and generated palettes more predictable than HSL. They can also represent colors outside the sRGB gamut on capable displays.
>
> Choose a format based on the task and your browser targets. When a fallback is required, place an older declaration first and the modern declaration second. A browser that cannot parse the later value keeps the earlier one:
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

HSL (Hue/Saturation/Lightness) remains useful when reasoning directly about a hue angle, saturation, and lightness. Experiment with the channels in browser DevTools and compare equal numeric changes in HSL with the same changes in OKLCH.

```css
.box {
  background-color: hsl(0deg 100% 50%);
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
> The `/` is a separator, not division. In modern color syntax, the channels before it describe the color and the value after it describes alpha. CSS uses the same separator pattern in other grammars where two groups of values need to remain distinct.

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

The `background` family of properties can also paint gradients and images. A solid `background-color` is still useful as a fallback and as the layer beneath a partially transparent image.
