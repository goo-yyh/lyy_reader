# Linear Gradients

`linear-gradient()` paints colors along a straight gradient line. It produces an image, so assign it to an image-valued property such as `background-image`.

## Direction and color stops

Without a direction, the gradient runs from top to bottom. An angle of `0deg` points upward, `90deg` points right, and `180deg` points downward. Direction keywords can be easier to read:

```css
.banner {
  background-image: linear-gradient(
    to right,
    hsl(265deg 75% 45%),
    hsl(330deg 85% 55%)
  );
}
```

A gradient can contain any number of color stops:

```html
<div class="spectrum" aria-hidden="true"></div>

<style>
  .spectrum {
    inline-size: min(30rem, 100%);
    block-size: 8rem;
    background-image: linear-gradient(
      90deg,
      deeppink,
      red,
      coral,
      gold,
      white
    );
  }
</style>
```

When no positions are supplied, the browser distributes the stops evenly:

![Five-stop gradient labeled at zero, twenty-five, fifty, seventy-five, and one hundred percent](../../images/10_little_big_details_20_01_the_gradient_from_above_with_5_labels_showing_the_color_stops_at_0_25_50_75_and.png)

Explicit positions control where a color is fully reached:

```css
.compressed {
  background-image: linear-gradient(
    to right,
    deeppink 0%,
    red 10%,
    coral 20%,
    gold 30%,
    white 100%
  );
}
```

## Hard lines and color bands

Two adjacent stops at the same position create an abrupt boundary. A two-position color stop is shorthand for repeating the same color at both positions:

```css
.stripes {
  background-image: linear-gradient(
    90deg,
    deeppink 0% 20%,
    gold 20% 40%,
    slateblue 40% 60%,
    turquoise 60% 80%,
    white 80% 100%
  );
}
```

Because the end of one band equals the start of the next, there is no space to interpolate between them.

## Move the interpolation midpoint

An unlabelled percentage between two color stops is a color hint. It says where the blend should reach the midpoint color:

```html
<div class="hint early" aria-label="Gradient whose midpoint occurs at twenty percent"></div>
<div class="hint late" aria-label="Gradient whose midpoint occurs at eighty percent"></div>

<style>
  .hint {
    inline-size: min(24rem, 100%);
    block-size: 5rem;
    margin-block: 1rem;
  }

  .early {
    background: linear-gradient(to right, deeppink, 20%, gold);
  }

  .late {
    background: linear-gradient(to right, deeppink, 80%, gold);
  }
</style>
```

![Diagram showing how a color hint shifts the midpoint of a gradient](../../images/10_little_big_details_20_02_visualization_showing_how_the_hint_affects_the_gradient.png)

Hints change the interpolation curve between adjacent stops; they do not move the stops themselves. When an exact visual transition matters, test the full rendered gradient at the component's real size and color profile.
