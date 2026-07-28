# Clipping With `clip-path`

`clip-path` defines which part of an element may be painted. Pixels outside the clipping region are hidden, but the element keeps its original layout box.

A triangle can be described with three points:

```css
.triangle {
  inline-size: 12rem;
  aspect-ratio: 1;
  background: linear-gradient(135deg, coral, rebeccapurple);
  clip-path: polygon(
    50% 0%,
    100% 100%,
    0% 100%
  );
}
```

For a basic shape on a CSS box, percentages are normally measured within the selected reference box. `0% 0%` is the top-left corner and `100% 100%` is the bottom-right corner. Polygon points are connected in the order listed, and the last point connects back to the first.

## Basic shapes

Choose the function that expresses the shape most directly:

```css
.avatar {
  clip-path: circle(50% at 50% 50%);
}

.spotlight {
  clip-path: ellipse(45% 35% at 50% 45%);
}

.cut-corners {
  clip-path: polygon(
    1rem 0,
    calc(100% - 1rem) 0,
    100% 1rem,
    100% calc(100% - 1rem),
    calc(100% - 1rem) 100%,
    1rem 100%,
    0 calc(100% - 1rem),
    0 1rem
  );
}

.cropped {
  clip-path: inset(1rem round 0.75rem);
}
```

`circle()`, `ellipse()`, `polygon()`, and `inset()` cover many interface shapes. SVG clipping references and path-based shapes are useful for more complex artwork, but introduce a coordinate system and compatibility surface that should be tested separately.

## Layout, hit testing, and semantics

Clipping changes painting, not document flow. The unclipped box still determines surrounding layout:

```css
.badge {
  inline-size: 10rem;
  block-size: 10rem;
  clip-path: circle(40%);
}
```

The badge still occupies a 10-by-10-rem layout box. Pointer hit testing is limited by the clip, so the invisible corners are not dependable click targets.

Clipping is not a semantic hiding mechanism. Text removed visually by a clip can still exist in the accessibility tree, search, and copy behavior. Do not use it to conceal content that should be unavailable. Also test keyboard focus indicators: an outline or shadow can be clipped along with the control.

## Animation

Compatible shapes can interpolate:

```css
.menu-icon {
  clip-path: polygon(
    0 15%,
    100% 15%,
    100% 85%,
    0 85%
  );
  transition: clip-path 200ms ease-out;
}

.menu-icon[data-state='open'] {
  clip-path: polygon(
    15% 0,
    100% 85%,
    85% 100%,
    0 15%
  );
}
```

For predictable interpolation, both polygons should contain the same number of points in corresponding order. Respect reduced-motion preferences when the shape change is large or attention-grabbing.

## Progressive enhancement

Start with a usable rectangle, then apply the decorative clip:

```css
.feature-image {
  border-radius: 1rem;
}

@supports (clip-path: polygon(0 0, 100% 0, 100% 100%)) {
  .feature-image {
    border-radius: 0;
    clip-path: polygon(0 0, 100% 8%, 92% 100%, 6% 92%);
  }
}
```

The [`clip-path` reference on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path) documents reference boxes, basic-shape grammar, SVG sources, and current compatibility details.
