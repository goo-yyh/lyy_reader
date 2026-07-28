# Rounded Shapes with `clip-path`

`polygon()` creates straight-edged clipping regions. For rounded shapes, `clip-path` also accepts `circle()` and `ellipse()`.

## Circle syntax

```css
.avatar {
  clip-path: circle(40% at 60% 45%);
}
```

The first value is the radius; the position after `at` is the center. When the radius is omitted, the browser derives it from a size keyword. Common choices include `closest-side` and `farthest-side`:

```css
.spotlight {
  clip-path: circle(closest-side at 30% 40%);
}
```

## Ellipse syntax

An ellipse has separate horizontal and vertical radii:

```html
<div class="landscape" aria-hidden="true"></div>

<style>
  .landscape {
    inline-size: min(28rem, 100%);
    aspect-ratio: 16 / 9;
    clip-path: ellipse(46% 38% at 58% 50%);
    background: linear-gradient(145deg, gold, coral, rebeccapurple);
  }
</style>
```

The ellipse follows this order:

```text
ellipse(horizontal-radius vertical-radius at horizontal-position vertical-position)
```

Unlike `border-radius`, clipping removes the painted and hit-tested portions outside the path. It does not change layout: surrounding elements still reserve the original rectangular box.

## Animate compatible shapes

Two circles or two ellipses with compatible values can interpolate smoothly:

```css
.reveal {
  clip-path: circle(25% at 50% 50%);
  transition: clip-path 300ms ease-out;
}

.reveal:is(:hover, :focus-visible) {
  clip-path: circle(75% at 50% 50%);
}

@media (prefers-reduced-motion: reduce) {
  .reveal {
    transition: none;
  }
}
```

Do not hide essential content behind a hover-only reveal. The expanded state must also be reachable by keyboard, and the content should remain available when CSS is absent.

## Complex paths

`path()` can describe curves and line segments with SVG path commands:

```css
.custom-shape {
  clip-path: path("M 0 20 Q 0 0 20 0 H 180 Q 200 0 200 20 V 100 H 0 Z");
}
```

Path coordinates in this form are fixed rather than automatically scaling with the element, so a shape designed for one size may not fit another. Prefer basic shapes for responsive components; use a path only when the required contour justifies explicit coordinate management.
