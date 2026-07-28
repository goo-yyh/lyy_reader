# Combining Clipping and Shadows

Applying `clip-path` and `filter: drop-shadow()` to the same element often produces no visible outer shadow. In the rendering pipeline, the filtered result is subsequently clipped, so the shadow outside the clipping path is removed.

Put the clip on a child and the filter on an unclipped wrapper:

```html
<div class="shape-shadow">
  <div class="ticket">
    <h2>Admit one</h2>
  </div>
</div>
```

```css
.shape-shadow {
  display: inline-block;
  filter: drop-shadow(
    0 0.75rem 1rem hsl(220deg 40% 10% / 0.3)
  );
}

.ticket {
  padding: 2rem;
  color: white;
  background: rebeccapurple;
  clip-path: polygon(
    0.75rem 0,
    calc(100% - 0.75rem) 0,
    100% 0.75rem,
    100% calc(100% - 0.75rem),
    calc(100% - 0.75rem) 100%,
    0.75rem 100%,
    0 calc(100% - 0.75rem),
    0 0.75rem
  );
}
```

The child produces the clipped silhouette. The parent's `drop-shadow()` sees that rendered silhouette and adds a contoured shadow afterward.

`box-shadow` on the wrapper would follow its rectangular box rather than the clipped ticket. Use it only when a rectangular shadow is the intended result.

## Common failure modes

- An ancestor with `overflow: hidden`, `overflow: clip`, a mask, or another clip can still cut off the parent's shadow.
- A filter creates a stacking context, so descendant `z-index` values no longer compete directly with outside siblings.
- The wrapper's layout box remains rectangular; clipping and filtering do not make surrounding content wrap around the visible polygon.
- Large, animated filters can increase compositing cost.

Keep the wrapper as small as practical, leave enough paint area for the blur, and test the component in its real stacking and overflow context.
