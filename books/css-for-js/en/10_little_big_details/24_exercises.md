# Gradient Exercises

These exercises combine gradients with positioning, sizing, and contrast. Try each task before opening the solution, then compare the reasoning rather than only the final values.

## 1. Readable image caption

Recreate this composition: a caption sits over the bottom of a photo, and the dark overlay fades gradually enough that no hard horizontal band is visible.

![Two dogs floating near the top, with a text overlay: “Dogs from Above”](../../images/10_little_big_details_24_01_two_dogs_floating_near_the_top_with_a_text_overlay_dogs_from_above.png)

Requirements:

- Keep the image's aspect ratio while cropping its content.
- Anchor the caption to the bottom edge.
- Use several intermediate alpha stops to create an eased fade.
- Preserve readable text contrast.

### Solution

```html
<figure class="photo-card">
  <img src="dogs.jpg" alt="Two dogs photographed from above">
  <figcaption>Dogs from Above</figcaption>
</figure>

<style>
  .photo-card {
    position: relative;
    inline-size: min(24rem, 100%);
    margin: 0;
    overflow: hidden;
    border-radius: 1rem;
    color: white;
  }

  .photo-card img {
    display: block;
    inline-size: 100%;
    aspect-ratio: 3 / 2;
    object-fit: cover;
  }

  .photo-card figcaption {
    position: absolute;
    inset: auto 0 0;
    display: flex;
    align-items: end;
    min-block-size: 62%;
    padding: 3rem 1rem 1rem;
    font: 700 1.4rem/1.2 system-ui;
    text-shadow: 0 1px 3px hsl(0deg 0% 0% / 0.8);
    background: linear-gradient(
      to bottom,
      hsl(0deg 0% 0% / 0) 0%,
      hsl(0deg 0% 0% / 0.03) 18%,
      hsl(0deg 0% 0% / 0.12) 38%,
      hsl(0deg 0% 0% / 0.32) 60%,
      hsl(0deg 0% 0% / 0.62) 82%,
      hsl(0deg 0% 0% / 0.82) 100%
    );
  }
</style>
```

The extra stops approximate an easing curve. Contrast still depends on the permitted photos, so test the lightest image in the content set instead of assuming the overlay is always sufficient.

## 2. Layered geometric patterns

Create one panel from two diagonal `linear-gradient()` layers and another from two `radial-gradient()` layers.

![Decorative background made from diagonal layers](../../images/10_little_big_details_24_02_decorative_background.png)

![Decorative background made from circular layers](../../images/10_little_big_details_24_03_decorative_background.png)

### Solution

```html
<div class="pattern linear-slopes" aria-hidden="true"></div>
<div class="pattern radial-slopes" aria-hidden="true"></div>

<style>
  :root {
    --blue-base: hsl(230deg 40% 20%);
    --blue-middle: hsl(230deg 40% 25%);
    --blue-light: hsl(230deg 40% 30%);
  }

  .pattern {
    inline-size: min(32rem, 100%);
    aspect-ratio: 16 / 7;
    background-color: var(--blue-base);
  }

  .linear-slopes {
    background-image:
      linear-gradient(
        160deg,
        transparent 49.8%,
        var(--blue-light) 50%
      ),
      linear-gradient(
        200deg,
        transparent 49.8%,
        var(--blue-middle) 50%
      );
  }

  .radial-slopes {
    background-image:
      radial-gradient(
        circle at 100% 120%,
        var(--blue-light) 0 50%,
        transparent 50.2%
      ),
      radial-gradient(
        circle at 20% 110%,
        var(--blue-middle) 0 48%,
        transparent 48.2%
      );
  }
</style>
```

Multiple backgrounds are painted from first to last: the first listed gradient is visually on top. Reversing the order changes which shape covers the other.

## 3. Trophy spotlight

Use a conic gradient to create a fan of light behind a trophy. The spotlight should originate near the bottom center and remain decorative.

![A gold trophy in front of a conic gradient](../../images/10_little_big_details_24_04_a_gold_trophy_in_front_of_a_conic_gradient.png)

![Solution preview](../../images/10_little_big_details_24_05_solution_preview.png)

### Solution

```html
<div class="trophy-stage">
  <span class="trophy" role="img" aria-label="Gold trophy">🏆</span>
</div>

<style>
  :root {
    --gold-dark: hsl(34deg 90% 42%);
    --gold: hsl(44deg 82% 68%);
    --gold-light: hsl(48deg 100% 88%);
  }

  .trophy-stage {
    display: grid;
    place-items: end center;
    inline-size: min(34rem, 100%);
    block-size: 20rem;
    overflow: hidden;
    border-radius: 100vmax 100vmax 8vmax 8vmax;
    background:
      conic-gradient(
        from 90deg at 50% 100%,
        var(--gold-dark) 0 50%,
        var(--gold) 62.5%,
        var(--gold-light) 75%,
        var(--gold) 87.5%,
        var(--gold-dark) 100%
      );
  }

  .trophy {
    font-size: 8rem;
    line-height: 1;
    transform: translateY(0.25em);
    filter: drop-shadow(0 0.2em 0.2em hsl(30deg 60% 20% / 0.3));
  }
</style>
```

The conic gradient rotates around the point declared after `at`. Placing that point at `50% 100%` makes the color wedges spread upward from the stage's bottom center. `100vmax` creates a reliably pill-like upper radius even when the element's size changes.
