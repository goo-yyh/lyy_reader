# Shadow Exercises

Complete each task before reading its solution. The solutions are standalone examples, so they can be copied into an empty HTML document for comparison.

## 1. Shadow the whole tooltip

Create a tooltip whose shadow follows both the rectangular bubble and its triangular pointer:

![Tooltip whose shadow follows the bubble and triangular pointer](../../images/10_little_big_details_13_01_a_tooltip_with_a_shadow_that_covers_the_entire_thing.png)

Requirements:

- Build the pointer with a pseudo-element.
- Apply one shadow to the combined silhouette.
- Keep the tooltip text readable and the pointer decorative.

### Solution

```html
<p class="tooltip" role="tooltip">Saved to your library</p>

<style>
  .tooltip {
    position: relative;
    inline-size: max-content;
    max-inline-size: 18rem;
    padding: 0.75rem 1rem;
    border-radius: 0.5rem;
    color: white;
    background: hsl(225deg 25% 18%);
    filter: drop-shadow(
      0 0.4rem 0.55rem hsl(225deg 30% 10% / 0.35)
    );
  }

  .tooltip::after {
    position: absolute;
    inset: 100% auto auto 1.25rem;
    inline-size: 1rem;
    block-size: 0.6rem;
    background: inherit;
    clip-path: polygon(0 0, 100% 0, 50% 100%);
    content: "";
  }
</style>
```

`filter: drop-shadow()` uses the final alpha contour, so the pseudo-element pointer and the bubble cast one continuous shadow. A `box-shadow` on the paragraph would follow only its rectangular border box.

## 2. Build a scrapbook card

Recreate the layered paper effect below. Use an inset shadow for the surrounding recess, an outer shadow for the card, and `drop-shadow()` for the nonrectangular heart.

![Scrapbook card with a mountain photo, heart sticker, and layered paper](../../images/10_little_big_details_13_02_a_photo_of_a_girl_on_a_mountain_adorned_with_a_heart_sticker_and_a_couple_layers.png)

### Solution

```html
<div class="scrapbook">
  <figure class="photo-card">
    <div class="photo" role="img" aria-label="Stylized mountain landscape"></div>
    <figcaption>Mountain notes</figcaption>
    <span class="sticker" aria-hidden="true">♥</span>
  </figure>
</div>

<style>
  .scrapbook {
    inline-size: min(28rem, 90%);
    padding: 0.75rem;
    border-radius: 0.4rem;
    background: hsl(42deg 35% 86%);
    box-shadow:
      inset 0.1rem 0.2rem 0.45rem hsl(30deg 20% 20% / 0.28);
  }

  .photo-card {
    position: relative;
    margin: 0;
    padding: 0.75rem 0.75rem 1.75rem;
    border-radius: 0.2rem;
    background: hsl(45deg 45% 96%);
    box-shadow:
      0.15rem 0.25rem 0.55rem hsl(30deg 20% 20% / 0.3);
    transform: rotate(-1.5deg);
  }

  .photo {
    aspect-ratio: 4 / 3;
    background:
      linear-gradient(155deg, transparent 50%, hsl(140deg 30% 25%) 51%),
      linear-gradient(25deg, hsl(210deg 70% 70%) 45%, hsl(45deg 80% 80%) 46%);
  }

  .photo-card figcaption {
    margin-block-start: 0.75rem;
    font: 600 1rem/1.2 system-ui;
  }

  .sticker {
    position: absolute;
    inset: -1.5rem auto auto -1.25rem;
    color: deeppink;
    font-size: 4rem;
    line-height: 1;
    filter: drop-shadow(
      0.1rem 0.2rem 0.25rem hsl(330deg 40% 20% / 0.4)
    );
    transform: rotate(-12deg);
  }
</style>
```

Each shadow describes a different material relationship: the wrapper recedes, the paper rises, and the heart follows its own glyph contour.
