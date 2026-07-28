# Border Radius

`border-radius` rounds each corner with a quarter ellipse. A corner can have different horizontal and vertical radii:

```html
<article class="card"></article>

<style>
  .card {
    inline-size: 18rem;
    block-size: 9rem;
    background: white;
    border-start-start-radius: 2.5rem 1.25rem;
  }
</style>
```

![A corner shown as part of an ellipse](../../images/10_little_big_details_06_01_the_above_playground_with_a_visual_ellipse_to_show_the_corner.svg)

The first radius extends along the horizontal axis; the second extends along the vertical axis. A single value such as `2rem` supplies both.

## Percentages

Horizontal percentages are resolved against the box width, while vertical percentages are resolved against its height. On a non-square box, equal percentages therefore create an ellipse rather than a circle:

```css
.portrait {
  inline-size: 18rem;
  block-size: 9rem;
  border-radius: 50%;
}
```

At `50%`, the horizontal diameter spans the width and the vertical diameter spans the height, producing a full ellipse.

![A 50 percent radius turns a rectangle into an ellipse](../../images/10_little_big_details_06_04_the_above_playground_with_a_visual_ellipse_to_show_the_corner.svg)

Use a square aspect ratio when the result must be a circle:

```css
.avatar {
  inline-size: 8rem;
  aspect-ratio: 1;
  border-radius: 50%;
}
```

For a pill whose length can change with its label, use a radius larger than the short side:

```css
.pill {
  padding: 0.5rem 1rem;
  border-radius: 100vmax;
}
```

The browser scales radii down when adjacent radii would overlap. That normalization is why an extremely large value safely resolves to the largest possible rounded end.

## Shorthand syntax

Without a slash, one to four values assign corners clockwise using the same expansion rules as margin:

```css
.box {
  /* top-left, top-right, bottom-right, bottom-left */
  border-radius: 1rem 2rem 3rem 4rem;
}
```

A slash separates horizontal radii from vertical radii:

```css
.blob {
  border-radius:
    45% 55% 35% 65%
    /
    60% 35% 65% 40%;
}
```

The four values on each side run clockwise from the top-left corner. This full syntax can create organic shapes, but it should remain decoration; do not make critical content or hit targets depend on an unpredictable silhouette.

Logical corner properties adapt to writing mode:

```css
.callout {
  border-start-start-radius: 1rem;
  border-start-end-radius: 1rem;
}
```

Use physical corner properties only when “top-left” is truly part of the artwork rather than the reading direction.

## Clipping descendants

The radius clips the element's own background and border, but an overflowing descendant can still paint outside the rounded corner. Clip it explicitly when the component requires that boundary:

```css
.media-card {
  border-radius: 1rem;
  overflow: clip;
}

.media-card img {
  display: block;
  inline-size: 100%;
}
```

Clipping can also cut off shadows, focus rings, popovers, and positioned children. Apply it to the smallest wrapper that truly owns the visual crop, not automatically to every rounded container.

Test large text, long labels, different writing modes, and nested backgrounds. The most reliable radius is the simplest value that preserves the component's content and interaction boundaries.
