# Easing Gradients

A two-stop gradient changes at a constant spatial rate. Just as motion can accelerate and decelerate over time, a gradient can be made to change slowly in one region and quickly in another.

![Diagram comparing a uniform color transition with a spatially eased transition](../../images/10_little_big_details_23_01_visualization_of_the_gradient_changing_colors.svg)

The start and end colors remain fixed; only the distribution of intermediate colors changes.

## Why overlays reveal linear interpolation

A simple transparent-to-dark overlay often forms a visible band because alpha increases at a constant rate. On a photo, the boundary between the almost-clear and visibly-dark regions can feel abrupt:

![Two dog photos used to compare linear and eased overlay gradients](../../images/10_little_big_details_23_02_two_upside_down_dog_heads.jpg)

Several intermediate stops can approximate an easing curve:

```css
.caption-overlay {
  background-image: linear-gradient(
    to bottom,
    hsl(0deg 0% 0% / 0) 0%,
    hsl(0deg 0% 0% / 0.02) 20%,
    hsl(0deg 0% 0% / 0.08) 40%,
    hsl(0deg 0% 0% / 0.2) 60%,
    hsl(0deg 0% 0% / 0.45) 80%,
    hsl(0deg 0% 0% / 0.8) 100%
  );
}
```

The positions are evenly spaced, but alpha increases slowly at first and more rapidly near the end. This resembles an ease-in curve over space.

## Color hints are a smaller adjustment

A color hint moves the midpoint between two stops:

```css
.early-midpoint {
  background-image: linear-gradient(
    to right,
    deeppink,
    30%,
    gold
  );
}
```

This is useful when one side should dominate, but a single hint does not describe an arbitrary easing curve. Use multiple explicit stops when the whole progression matters.

## Build and inspect the stops

For a reusable overlay:

1. Choose the final opacity required for readable text.
2. Sample an easing curve at several positions.
3. Convert each sample to an alpha stop.
4. Inspect the gradient over the lightest and busiest permitted images.
5. Add or move stops only where a visible band remains.

More stops are not automatically better. Six to ten well-placed stops are often enough for a smooth overlay, while dozens make the declaration difficult to maintain without a visible benefit.

The overlay still needs contrast testing. Easing removes a harsh transition; it does not guarantee that the final background behind every glyph is dark enough.

## Complete caption example

```html
<figure class="photo-card">
  <div class="photo-card__image" role="img" aria-label="Abstract aerial landscape"></div>
  <figcaption>Landscape from above</figcaption>
</figure>

<style>
  .photo-card {
    position: relative;
    inline-size: min(30rem, 100%);
    aspect-ratio: 3 / 2;
    margin: 0;
    overflow: hidden;
    border-radius: 1rem;
    color: white;
    background: hsl(190deg 55% 35%);
  }

  .photo-card__image {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 25% 30%, gold, transparent 18%),
      linear-gradient(145deg, turquoise, royalblue 55%, rebeccapurple);
  }

  .photo-card figcaption {
    position: absolute;
    inset: auto 0 0;
    padding: 5rem 1.25rem 1.25rem;
    font: 700 1.4rem/1.2 system-ui;
    background-image: linear-gradient(
      to bottom,
      hsl(0deg 0% 0% / 0) 0%,
      hsl(0deg 0% 0% / 0.03) 22%,
      hsl(0deg 0% 0% / 0.12) 44%,
      hsl(0deg 0% 0% / 0.3) 66%,
      hsl(0deg 0% 0% / 0.58) 84%,
      hsl(0deg 0% 0% / 0.82) 100%
    );
  }
</style>
```
