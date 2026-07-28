# Radial Gradients

`radial-gradient()` starts at a center point and expands outward as concentric circles or ellipses. Like every CSS gradient, it accepts color stops and produces an image.

## Shape, size, and position

The prelude before the first comma can specify:

- `circle` or `ellipse`;
- a size such as `closest-side`, `farthest-corner`, or explicit radii;
- a center after the `at` keyword.

```html
<div class="spotlight" aria-hidden="true"></div>

<style>
  .spotlight {
    inline-size: min(28rem, 100%);
    aspect-ratio: 16 / 9;
    background-image: radial-gradient(
      circle 8rem at 30% 35%,
      hsl(48deg 100% 92%) 0%,
      hsl(42deg 100% 65%) 35%,
      hsl(260deg 55% 28%) 100%
    );
  }
</style>
```

The example creates a circle with an `8rem` radius centered at `30% 35%`. The percentages are measured within the gradient box.

## Circles and ellipses

When no shape is specified, the default is an ellipse. This is useful for filling a rectangular surface:

```css
.soft-vignette {
  background-image: radial-gradient(
    ellipse at center,
    transparent 45%,
    hsl(220deg 30% 10% / 0.75) 100%
  );
}
```

Use `circle` when equal horizontal and vertical radii matter:

```css
.sunset {
  background-image: radial-gradient(
    circle at 50% 100%,
    white 0%,
    yellow 8%,
    gold 18%,
    coral 32%,
    skyblue 70%
  );
}
```

Here the center sits at the midpoint of the bottom edge, so the colors radiate upward and outward.

## Control the ending shape

Size keywords describe where the final gradient shape reaches:

```css
.near-edge {
  background: radial-gradient(
    circle closest-side at 25% 40%,
    white,
    royalblue
  );
}

.far-corner {
  background: radial-gradient(
    circle farthest-corner at 25% 40%,
    white,
    royalblue
  );
}
```

`closest-side` reaches the nearest side of the box; `farthest-corner` reaches its farthest corner. Explicit sizes are better when two components must match exactly, while keywords adapt naturally to changing dimensions.

Multiple radial gradients can be layered with commas to create highlights, dots, or lighting effects. Remember that the first listed background image is painted on top.
