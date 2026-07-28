# Nested Corner Radii

When a rounded child sits inside a rounded parent, giving both boxes the same `border-radius` makes the gap look thicker near the corners:

![Close view of a nested corner whose inner and outer radii do not align](../../images/10_little_big_details_07_01_zoomed_in_screenshot_from_the_playground_above.png)

Each radius describes a different circle:

![Two nonconcentric corner circles over a nested card](../../images/10_little_big_details_07_02_the_dog_result_but_with_overlapping_circles_drawn_in_the_corner.png)

For an even-looking gap, the arcs should be concentric:

![Two concentric corner circles over a nested card](../../images/10_little_big_details_07_03_the_dog_result_but_with_overlapping_circles_drawn_in_the_corner.png)

The resulting spacing remains visually consistent around the bend:

![Close view of a corrected nested corner with an even gap](../../images/10_little_big_details_07_04_zoomed_in_screenshot_from_the_playground_above_but_with_fixed_corners.png)

## Calculate the related radius

When the visible gap between the parent and child is `g`, the basic relationship is:

```text
outer radius = inner radius + gap
```

![Diagram measuring the inner radius, gap, and resulting outer radius](../../images/10_little_big_details_07_05_the_dog_result_but_with_overlapping_circles_drawn_in_the_corner.png)

For a `16px` inner radius and an `8px` gap, the matching outer radius is `24px`. Store the values once so the relationship survives design changes:

```html
<article class="card">
  <div class="card__media" aria-hidden="true"></div>
  <h2>Nested radii</h2>
  <p>The gap follows the same curve around every corner.</p>
</article>

<style>
  .card {
    --inner-radius: 1rem;
    --gap: 0.5rem;
    --outer-radius: calc(var(--inner-radius) + var(--gap));

    max-inline-size: 20rem;
    padding: var(--gap);
    border-radius: var(--outer-radius);
    background: hsl(220deg 25% 92%);
  }

  .card__media {
    aspect-ratio: 16 / 9;
    border-radius: var(--inner-radius);
    background: linear-gradient(135deg, coral, rebeccapurple);
  }
</style>
```

If the outer radius is the design token, derive the inner radius instead:

```css
.card {
  --outer-radius: 1.5rem;
  --gap: 0.5rem;
  --inner-radius: max(0px, calc(var(--outer-radius) - var(--gap)));

  padding: var(--gap);
  border-radius: var(--outer-radius);
}

.card__media {
  border-radius: var(--inner-radius);
}
```

`max(0px, …)` prevents a negative radius when the gap is larger than the outer radius.

## Account for the real visible gap

Use the distance between the two visible curves, not automatically the declared `padding`. A parent border, an extra wrapper, or different padding on each side changes that distance. For asymmetric spacing, calculate horizontal and vertical radii separately or define each corner explicitly.

Also remember that concentric geometry is a starting point, not a law. Very small controls, thick borders, or intentionally stylized shapes may need optical adjustment after the mathematical values are applied.
