# Gradient Foundations

CSS gradients are generated images. They can be used anywhere an `<image>` value is accepted, including `background-image`, masks, borders through `border-image`, and list markers in supporting contexts.

The three core families describe different geometries:

- `linear-gradient()` changes color along a line.
- `radial-gradient()` changes color outward from a center as circles or ellipses.
- `conic-gradient()` changes color around a center angle.

```css
.samples {
  --start: hsl(250deg 90% 60%);
  --end: hsl(330deg 90% 60%);
}

.linear {
  background: linear-gradient(135deg, var(--start), var(--end));
}

.radial {
  background: radial-gradient(circle at 30% 25%, var(--end), var(--start));
}

.conic {
  background: conic-gradient(from -45deg, var(--start), var(--end), var(--start));
}
```

A gradient has no intrinsic dimensions of its own; it is generated for the area in which it is painted. Changing the element size therefore changes the gradient's coordinate system unless explicit lengths or background sizing constrain it.

## Stops, transitions, and hard edges

Color stops pair a color with a position:

```css
.banner {
  background: linear-gradient(
    to right,
    navy 0 25%,
    rebeccapurple 25% 70%,
    hotpink 70% 100%
  );
}
```

Giving adjacent colors the same boundary creates a hard edge. Spacing stops apart creates an interpolated transition. Additional intermediate stops can shape the perceived easing of that transition.

Repeating functions tile a defined interval:

```css
.stripes {
  background: repeating-linear-gradient(
    135deg,
    hsl(220deg 25% 18%) 0 0.75rem,
    hsl(220deg 25% 24%) 0.75rem 1.5rem
  );
}
```

## Color interpolation

The middle of a gradient is calculated in a color space; it is not simply “half of each visible color.” Modern gradient syntax can request a space explicitly:

```css
.vivid {
  background: linear-gradient(
    in oklch,
    oklch(65% 0.25 25deg),
    oklch(70% 0.2 300deg)
  );
}
```

Choose a space deliberately when the path between endpoints matters, and provide a simpler fallback when required by the product's browser targets.

Gradients are visual paint, not content. They need no alternative text when decorative, but text placed over them must retain contrast across the entire rendered area and in every responsive state.
