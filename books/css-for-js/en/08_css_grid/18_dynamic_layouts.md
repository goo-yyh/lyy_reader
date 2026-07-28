# Dynamic Layouts

Independent nested grids calculate their tracks independently. This is usually correct, but it becomes a problem when cards in separate rows should share an image/text boundary.

![A yellow pufferfish artwork](../../images/08_css_grid_18_01_a_big_yellow_pufferfish.jpg)

## Why equal fractions can look unequal

```css
.card {
  display: grid;
  grid-template-columns: 2fr 1fr;
}
```

The ratio is calculated within each card. A long unbreakable heading in the text column can increase that track's automatic minimum, leaving less room for the image. A sibling with shorter content performs a different calculation.

Replacing fractions with `66% 34%` forces the ratio, but it can make the text overflow. The useful behavior is the content-aware flexibility; the missing behavior is coordination between cards.

![A card whose text needs more width than the forced ratio provides](../../images/08_css_grid_18_02_screenshot_showing_the_fourth_card_the_machine_image_is_nice_and_wide_but_the_te.png)

## Move the shared tracks to the parent

The parent can own two tracks for each visual card column. Every card spans one image/text pair and adopts it with subgrid.

```html
<section class="works">
  <article class="work">
    <div class="art art-a" role="img" aria-label="Yellow organic form"></div>
    <div class="copy">
      <h2>Organic Study</h2>
      <p>A compact investigation of shape and reflected light.</p>
    </div>
  </article>

  <article class="work">
    <div class="art art-b" role="img" aria-label="Pink folded surface"></div>
    <div class="copy">
      <h2>Folded Surface</h2>
      <p>Layered planes create a soft architectural rhythm.</p>
    </div>
  </article>

  <article class="work">
    <div class="art art-c" role="img" aria-label="Blue circular forms"></div>
    <div class="copy">
      <h2>Blue Orbit</h2>
      <p>Repeated circles explore scale and negative space.</p>
    </div>
  </article>

  <article class="work">
    <div class="art art-d" role="img" aria-label="Dense mechanical study"></div>
    <div class="copy">
      <h2>Infinite Instrument Panel</h2>
      <p>A dense arrangement of switches, keys, and indicators.</p>
    </div>
  </article>
</section>
```

```css
.works {
  display: grid;
  grid-template-columns:
    minmax(8rem, 2fr) minmax(min-content, 1fr)
    minmax(8rem, 2fr) minmax(min-content, 1fr);
  gap: 1rem;
}

.work {
  grid-column: span 2;
  display: grid;
  grid-template-columns: subgrid;
  min-width: 0;
  border: 1px solid #aaa;
}

.art {
  min-height: 12rem;
  background: linear-gradient(135deg, #ffd43b, #f08c00);
}

.art-b {
  background: linear-gradient(135deg, #fcc2d7, #cc5de8);
}

.art-c {
  background: radial-gradient(circle, #74c0fc 20%, #1864ab 21% 45%, #0b2239 46%);
}

.art-d {
  background: repeating-linear-gradient(45deg, #495057 0 8px, #adb5bd 8px 16px);
}

.copy {
  min-width: 0;
  padding: 1rem;
}

.copy h2 {
  overflow-wrap: anywhere;
}

@media (width < 42rem) {
  .works {
    grid-template-columns: minmax(8rem, 2fr) minmax(0, 1fr);
  }
}
```

On a wide screen, parent tracks 1–2 form the left card column and tracks 3–4 form the right card column. Cards in later rows reuse the same pair, so their image/text boundaries align.

On a narrow screen, the parent has one pair. Every card spans those two tracks, so all four cards share one boundary.

## What content changes

The text tracks use `minmax(min-content, 1fr)`. A longer title can increase the relevant track's minimum. The paired image track then receives less free space, but the card remains contained.

This is dynamic in a useful sense:

- content determines the minimum it genuinely needs;
- available space determines the flexible remainder;
- all cards sharing those parent tracks see the same result.

If breaking long words is acceptable, use `minmax(0, 1fr)` for the text track and `overflow-wrap: anywhere`. That changes the product decision from “preserve min-content” to “permit more wrapping.”

## Keep shared scope intentional

Subgrid coordinates only cards that cover the same parent tracks. In the four-track desktop layout, the left and right card columns may have different boundaries because they use different track pairs.

If every card on the page must use one identical boundary, choose one parent pair and place cards in one column, or use a fixed/design-token image track. Do not expand the shared grid farther than the relationship requires.

## When independent grids are better

Keep each card independent when:

- cards have intentionally different proportions;
- alignment across rows has no visual meaning;
- the collection uses arbitrary masonry-like placement;
- a responsive breakpoint changes the card's internal structure completely.

Subgrid is valuable because it exposes content contributions to a shared sizing calculation—not because every nested layout should become globally coupled.
