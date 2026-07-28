# Color Manipulation with Filters

Color filter functions transform every rendered pixel in an element, including text, borders, backgrounds, images, and descendants. This makes them useful for whole-element states, but too broad when only one CSS color should change.

## Core functions

- `brightness(1)` keeps the original brightness; values below or above `1` darken or brighten it.
- `contrast(1)` preserves contrast.
- `saturate(1)` preserves saturation, while `grayscale(1)` removes all color.
- `hue-rotate(60deg)` rotates hues around the color wheel.
- `sepia(1)` applies the full sepia conversion.

```css
.muted-preview {
  filter: brightness(0.95) contrast(1.08) saturate(0.7);
}
```

Percentages and numbers are equivalent for most of these functions: `120%` is the same as `1.2`. Values are not interchangeable across every function, so check the grammar of the specific function you use.

## Interactive states

Filters can adjust a gradient, image, and text together without reconstructing their individual colors:

```html
<button class="action" type="button">Save changes</button>

<style>
  .action {
    padding: 0.75rem 1rem;
    border: 0;
    border-radius: 0.5rem;
    color: white;
    background: linear-gradient(135deg, rebeccapurple, deeppink);
    filter: brightness(1) saturate(1);
    transition: filter 160ms ease-out;
  }

  .action:is(:hover, :focus-visible) {
    filter: brightness(1.12) saturate(1.08);
  }

  .action:active {
    filter: brightness(0.9) saturate(1);
  }

  @media (prefers-reduced-motion: reduce) {
    .action {
      transition: none;
    }
  }
</style>
```

Always preserve a visible keyboard focus indicator; a brightness change alone is easy to miss and may not satisfy focus-appearance requirements.

## Hue rotation

`hue-rotate()` shifts the hue of each pixel while leaving alpha unchanged. A rotation of `60deg` moves a hue sixty degrees around the color wheel:

![Color wheel illustrating a sixty-degree hue rotation](../../images/10_little_big_details_03_01_color_wheel_showing_a_60_degree_increase.png)

The operation works in a color matrix, so it does not behave exactly like selecting a new HSL hue. Complex artwork may also contain skin tones, brand colors, or status colors that should not rotate together. Use it for controlled decorative assets, and verify the complete result rather than assuming every pixel will remain meaningful.

Color filters do not replace accessibility testing. They can reduce contrast or erase distinctions that users rely on, so check every interactive state and never communicate status by filtered color alone.
