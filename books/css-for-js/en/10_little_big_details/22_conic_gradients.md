# Conic Gradients

`conic-gradient()` rotates colors around a center point. Stop positions describe angles around that point rather than distances along a line or radius, which makes conic gradients useful for color wheels, segmented rings, and fan-shaped light.

## Basic syntax

The optional prelude follows this order:

```text
from <angle> at <position>
```

```html
<div class="wheel" aria-hidden="true"></div>

<style>
  .wheel {
    inline-size: 12rem;
    aspect-ratio: 1;
    border-radius: 50%;
    background-image: conic-gradient(
      from 45deg at 50% 50%,
      deeppink,
      gold,
      turquoise,
      slateblue,
      deeppink
    );
  }
</style>
```

`from 45deg` rotates the zero-angle seam, while `at 50% 50%` places the center in the middle.

## Control the seam

The final color meets the first color at the zero-angle seam. If those colors differ, the seam is abrupt. Repeat the starting color at the end for a continuous blend:

```css
.smooth-wheel {
  background-image: conic-gradient(
    deeppink,
    coral,
    gold,
    coral,
    deeppink
  );
}
```

To make every boundary abrupt, give neighboring colors adjacent ranges:

```css
.segments {
  border-radius: 50%;
  background-image: conic-gradient(
    deeppink 0% 33.333%,
    gold 33.333% 66.667%,
    slateblue 66.667% 100%
  );
}
```

If the segments represent data, the gradient is only presentation. Provide the values as text, a table, or accessible SVG semantics rather than relying on colored wedges alone.

## Practice: match two origins

Recreate the direction and center shown in these targets:

![Conic gradient whose seam starts at ninety degrees from the bottom center](../../images/10_little_big_details_22_01_conic_gradient_goal_1.png)

![Conic gradient whose seam starts at two hundred seventy degrees near the right edge](../../images/10_little_big_details_22_02_conic_gradient_goal_2.png)

### Solution

```css
.first-target {
  background-image: conic-gradient(
    from 90deg at 50% 100%,
    deeppink,
    gold,
    slateblue,
    deeppink
  );
}

.second-target {
  background-image: conic-gradient(
    from 270deg at 100% 25%,
    deeppink,
    gold,
    slateblue,
    deeppink
  );
}
```

Changing `from` rotates the color sequence without moving its center. Changing the position after `at` moves the center itself, so some of the circular sweep can lie outside the element.
