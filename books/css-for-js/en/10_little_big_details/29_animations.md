# Animating Clipping Paths

Basic `clip-path` shapes can interpolate when their structures are compatible. For `polygon()`, the start and end should have the same number of points in corresponding order.

```html
<button class="shape-button" type="button">
  <span class="shape-button__icon" aria-hidden="true"></span>
  <span class="visually-hidden">Play</span>
</button>
```

```css
.shape-button__icon {
  display: block;
  inline-size: 2rem;
  aspect-ratio: 1;
  background: currentColor;
  clip-path: polygon(
    10% 0%,
    90% 50%,
    90% 50%,
    10% 100%
  );
  transition: clip-path 180ms ease-out;
}

.shape-button:hover .shape-button__icon,
.shape-button:focus-visible .shape-button__icon {
  clip-path: polygon(
    0% 0%,
    100% 0%,
    100% 100%,
    0% 100%
  );
}
```

The apparent triangle still has four declared points: the middle two share the same position. That lets it interpolate to a four-cornered square without adding or removing a point during the transition.

Keep point order consistent. If one polygon walks clockwise and the other jumps between unrelated corners, the intermediate shape may twist through itself.

## Keyframes

Keyframes can pass through several compatible silhouettes:

```css
@keyframes pulse-shape {
  0%,
  100% {
    clip-path: polygon(50% 0%, 100% 100%, 50% 82%, 0% 100%);
  }

  50% {
    clip-path: polygon(50% 12%, 88% 88%, 50% 100%, 12% 88%);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .status-mark[data-active='true'] {
    animation: pulse-shape 900ms ease-in-out infinite;
  }
}
```

For reduced motion, keep the meaningful final shape or state without the repeating interpolation. Do not make status understandable only through movement.

## Focus and hit targets

The clipped visual region may be smaller than the layout box, and outside portions are not dependable pointer targets. Keep the semantic button large enough, and clip a decorative child rather than the focusable element. This also prevents the focus outline from being cut into the same shape.

## Performance

The rendering path for an animated clip depends on the shape, browser, hardware, element size, and surrounding effects. Do not add `will-change: transform` as an unrelated layer-promotion trick; that behavior is engine-specific and can consume memory without improving the actual clip animation.

If profiling shows that advance preparation helps, use the property that changes and limit its lifetime:

```css
.shape-button__icon {
  will-change: clip-path;
}

@media (prefers-reduced-motion: reduce) {
  .shape-button__icon {
    transition: none;
    will-change: auto;
  }
}
```

For a small icon, `will-change` may be unnecessary. Measure paint and composite work in browser performance tools, remove the hint when idle if many elements are involved, and prefer simpler shapes or shorter motion when frame time is unstable.
