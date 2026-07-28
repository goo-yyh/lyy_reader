# Accessible Color

Accessible color requires two separate checks:

1. Can essential text, controls, and graphics be distinguished from their backgrounds?
2. Is every meaning available without depending on color alone?

Passing one check does not guarantee the other.

## Contrast requirements

WCAG contrast ratio ranges from `1:1` for identical colors to `21:1` for black and white. For WCAG 2.2 level AA, the common minimums are:

| Content | Minimum ratio |
| --- | ---: |
| Normal text | 4.5:1 |
| Qualifying large text | 3:1 |
| Essential control boundaries, states, and graphical objects | 3:1 |

Level AAA raises text targets to `7:1` for normal text and `4.5:1` for qualifying large text. These numbers are minimum thresholds, not design goals; thin type, glare, low-quality displays, and busy backgrounds can justify more contrast.

Measure the colors that are actually composited. Opacity, gradients, images, filters, and blend modes can produce a different result from the source tokens.

## Text over images

An image does not have one representative background color:

![Baskets of bright red strawberries with highlights and dark gaps](../../images/10_little_big_details_16_01_vibrant_red_strawberries_in_baskets.jpg)

Sampling tools can reveal which pixels sit behind the text:

![Strawberry photo with a color sampler positioned over the image](../../images/10_little_big_details_16_02_strawberry_photo_with_a_color_picker_overlay.png)

Check the lightest and darkest plausible regions, not merely an average:

![Color sampler checking a bright highlight on a strawberry](../../images/10_little_big_details_16_03_strawberry_photo_with_a_color_picker_overlay.png)

When authors cannot control every image, add a predictable surface behind the text:

```html
<figure class="hero">
  <div class="hero__art" role="img" aria-label="Baskets of fresh strawberries"></div>
  <figcaption>Fresh strawberries available today</figcaption>
</figure>

<style>
  .hero {
    position: relative;
    max-inline-size: 36rem;
    min-block-size: 18rem;
    margin: 0;
    overflow: hidden;
    border-radius: 1rem;
    color: white;
    background: hsl(355deg 70% 35%);
  }

  .hero__art {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 30% 35%, hsl(350deg 90% 65%), transparent 18%),
      radial-gradient(circle at 65% 45%, hsl(350deg 80% 50%), transparent 24%),
      hsl(350deg 65% 32%);
  }

  .hero figcaption {
    position: absolute;
    inset: auto 0 0;
    padding: 4rem 1.25rem 1.25rem;
    font: 700 1.5rem/1.2 system-ui;
    background: linear-gradient(
      to bottom,
      transparent,
      hsl(0deg 0% 0% / 0.82)
    );
  }
</style>
```

![Strawberry banner with a dark overlay supporting readable white text](../../images/10_little_big_details_16_04_vibrant_red_strawberries_in_baskets.jpg)

Text shadow can improve local edge separation, but it is not a reliable substitute for a sufficiently contrasting background.

## Do not encode meaning with color alone

People perceive colors differently, and displays or user settings can remove color distinctions. A simulated color wheel illustrates how several vision conditions can compress or merge hues:

![Color wheel shown under typical vision and several color-vision simulations](../../images/10_little_big_details_16_05_color_wheel_with_simulated_colors.png)

An error field should not rely on a red border alone. Add programmatic state, an icon or text cue, and a connected explanation:

```html
<label for="email">Email address</label>
<input
  id="email"
  type="email"
  aria-invalid="true"
  aria-describedby="email-error"
>
<p id="email-error" class="error">
  <span aria-hidden="true">⚠</span>
  Enter an address in the form name@example.com.
</p>

<style>
  input[aria-invalid="true"] {
    border: 2px solid hsl(5deg 72% 42%);
    background:
      linear-gradient(hsl(5deg 80% 96%), hsl(5deg 80% 96%));
  }

  .error {
    color: hsl(5deg 72% 35%);
    font-weight: 650;
  }

  @media (forced-colors: active) {
    input[aria-invalid="true"] {
      border-color: Mark;
    }
  }
</style>
```

The message identifies the problem even if red cannot be distinguished. `aria-invalid` exposes the state programmatically, and `aria-describedby` associates the explanation with the field.

## Test the full system

For each component:

- calculate contrast for every text and control state;
- test real gradients and images at their lowest-contrast points;
- emulate multiple color-vision differences without treating simulation as a substitute for user testing;
- enable forced colors and check that boundaries, focus, and status remain visible;
- zoom text and confirm that reflow does not separate cues from their controls.

Automated checks catch many simple color pairs, but they cannot always determine the final pixel behind text or whether color is the only carrier of meaning. Combine automation with visual and keyboard inspection.
