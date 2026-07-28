# CSS Shadows

Shadows can communicate separation, elevation, focus, or the direction of an imagined light source. They should support the interface hierarchy rather than decorate every box.

CSS offers three related tools:

- `box-shadow` follows an element's box.
- `text-shadow` follows text glyphs.
- `filter: drop-shadow()` follows the alpha silhouette of the rendered element and its descendants.

## `box-shadow`

A box shadow can include horizontal offset, vertical offset, blur radius, spread radius, color, and the optional `inset` keyword:

```css
.card {
  box-shadow:
    0 0.75rem 1.5rem -0.5rem hsl(220deg 40% 10% / 0.28);
}
```

Read the values in order:

1. `0`: horizontal offset.
2. `0.75rem`: vertical offset.
3. `1.5rem`: blur radius.
4. `-0.5rem`: spread radius.
5. The final value: shadow color.

Positive spread expands the shadow's starting shape; negative spread contracts it. Blur radius cannot be negative.

Multiple shadows are comma-separated, with the first one painted on top:

```css
.card {
  box-shadow:
    0 1px 2px hsl(220deg 40% 10% / 0.14),
    0 1rem 3rem hsl(220deg 40% 10% / 0.18),
    inset 0 0 0 1px hsl(0deg 0% 100% / 0.18);
}
```

Layering a tight contact shadow with a softer ambient shadow often looks more natural than one very dark blur.

## `drop-shadow()`

The filter uses offset, offset, blur standard deviation, and color:

```css
.sticker {
  filter: drop-shadow(
    0.25rem 0.5rem 0.7rem hsl(220deg 40% 10% / 0.35)
  );
}
```

Its third length is defined differently from the `box-shadow` blur radius, so equal numbers do not produce identical softness. `drop-shadow()` has no spread distance or inset mode. Its main advantage is the contoured silhouette covered in [Contoured Shadows](10_contoured_shadows.md).

## `text-shadow`

Text shadows accept horizontal offset, vertical offset, optional blur radius, and color:

```css
.hero-title {
  color: white;
  text-shadow:
    0 1px 2px hsl(220deg 40% 10% / 0.75),
    0 0.35rem 1rem hsl(220deg 40% 10% / 0.35);
}
```

A subtle shadow can help text remain legible over a varied image, but it is not a substitute for sufficient contrast. Prefer a stable overlay or background when the underlying media can vary widely.

## A practical shadow system

Define a small set of semantic levels instead of inventing values for each component:

```css
:root {
  --shadow-color: 220deg 40% 10%;
  --shadow-low:
    0 1px 2px hsl(var(--shadow-color) / 0.16);
  --shadow-medium:
    0 0.5rem 1rem -0.25rem hsl(var(--shadow-color) / 0.22);
  --shadow-high:
    0 1.5rem 3rem -0.75rem hsl(var(--shadow-color) / 0.3);
}
```

Test shadows in every theme. A shadow tuned for a white surface can disappear or look dirty on a dark surface; dark themes may need lower opacity, a different hue, or a faint light border.

Large blurred shadows and filters expand the painted area and can increase compositing cost. Avoid animating large blur radii during scrolling, and measure complex surfaces on representative devices.
