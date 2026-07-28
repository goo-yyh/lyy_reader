# Single-Sided Shadows

A blurred shadow normally becomes visible on every side of its element. The optional spread radius in `box-shadow` can shrink the shadow before the blur is applied, leaving only the part moved into view by an offset.

The complete order is:

```text
box-shadow: x-offset y-offset blur-radius spread-radius color
```

A positive spread expands the shadow shape; a negative spread contracts it:

```css
.expanded {
  box-shadow: 0 0 0 0.5rem hsl(220deg 20% 20% / 0.2);
}

.contracted {
  box-shadow: 0 0 0 -0.5rem hsl(220deg 20% 20% / 0.2);
}
```

## Reveal one edge

Use a negative spread close to the blur radius, then move the remaining shadow toward the desired edge:

```html
<article class="raised-edge">
  <h2>Single lower edge</h2>
  <p>The upper and side shadows are contracted out of view.</p>
</article>

<style>
  .raised-edge {
    --blur: 0.75rem;
    --spread: calc(-1 * var(--blur));
    --offset-y: 0.9rem;

    max-inline-size: 24rem;
    padding: 1.25rem;
    border-radius: 0.75rem;
    background: white;
    box-shadow:
      0 var(--offset-y) var(--blur) var(--spread)
      hsl(220deg 30% 15% / 0.35);
  }
</style>
```

Negative spread does not literally clip the shadow to one side. It reduces the source shape, while the offset controls which part remains visible. The exact balance depends on the element size, corner radius, blur, and background.

To reveal the right edge instead, use a horizontal offset:

```css
.right-edge {
  box-shadow:
    0.9rem 0 0.75rem -0.75rem
    hsl(220deg 30% 15% / 0.35);
}
```

Shadow offsets are physical coordinates. If the side has semantic meaning such as “inline end,” provide direction-aware tokens or separate rules for different writing directions.

The `drop-shadow()` filter has no spread argument, so this contraction technique is specific to `box-shadow`. Use `drop-shadow()` instead when the shadow must follow the alpha contour of nonrectangular content.
