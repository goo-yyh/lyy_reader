# CSS Math with `calc()`

`calc()` lets CSS preserve a relationship instead of freezing its result:

```css
.panel {
  inline-size: calc(100% - 2rem);
  max-inline-size: 60rem;
}
```

This is most valuable when the terms use different units or depend on values known only during layout. If every term is a constant in the same unit, precomputing the result is often easier to read.

CSS math follows normal precedence. Spaces are required around binary `+` and `-`; consistently spacing every operator is a good habit.

```css
.gallery {
  --columns: 4;
  --gap: 1rem;

  inline-size: min(100%, 60rem);
  grid-template-columns: repeat(var(--columns), 1fr);
  gap: var(--gap);
}

.gallery__item {
  inline-size: calc(
    (100% - (var(--columns) - 1) * var(--gap))
    / var(--columns)
  );
}
```

The Grid declaration already solves this particular layout, so the manual item calculation is educational rather than preferable. Use the layout algorithm when it already expresses the relationship.

## Mixing custom properties and units

Custom properties make inputs explicit:

```css
.card {
  --space: 1rem;

  padding: var(--space);
  border-radius: calc(var(--space) / 2);
  box-shadow:
    0 calc(var(--space) / 4)
    calc(var(--space) / 2)
    rgb(0 0 0 / 0.2);
}
```

Modern CSS typed arithmetic supports `+`, `-`, `*`, and `/`, but the result must have a type accepted by the receiving property. Adding `1s` to `1px`, or multiplying two lengths into a squared length, cannot produce a valid ordinary CSS length.

Do not use CSS as a unit-conversion comment:

```css
h2 {
  /* The design token is intentionally 1.5rem. */
  font-size: 1.5rem;
}
```

Writing `calc(24 / 16 * 1rem)` hides the assumption that the initial size is 16 pixels and does not make the design more accessible. Choose the relative value directly and test it with user font preferences.

## Calculating color channels

Angles wrap around the hue circle, so negative and greater-than-360-degree hues are valid:

```css
:root {
  --root-hue: 10deg;
  --range: 35deg;

  --start-hue: calc(var(--root-hue) - var(--range));
  --end-hue: calc(var(--root-hue) + var(--range));
}

.banner {
  background: linear-gradient(
    120deg,
    hsl(var(--start-hue) 90% 55%),
    hsl(var(--end-hue) 90% 55%)
  );
}
```

For deriving a color from an existing color, modern relative-color syntax can be more direct:

```css
.button {
  --base: oklch(62% 0.2 250);
  background: var(--base);
  border-color: oklch(from var(--base) calc(l - 0.12) c h);
}
```

Use `@supports` if an older browser baseline needs a fallback, and verify the resulting colors rather than assuming a channel adjustment preserves contrast.

## Exercise: Generative tiles

Create sixteen tiles from an index, CSS math, custom properties, and gradients. Here are three possible visual directions:

![A paint-chip composition generated from repeated tiles](../../images/06_responsive_css_10_01_generative_art_example.png)

![A window-like composition generated from repeated tiles](../../images/06_responsive_css_10_02_generative_art_example.png)

![A beach-colored composition generated from repeated tiles](../../images/06_responsive_css_10_03_generative_art_example.png)

### Starting structure

```html
<div class="art" aria-label="A grid of sixteen colored tiles">
  <span style="--index: 0"></span>
  <span style="--index: 1"></span>
  <span style="--index: 2"></span>
  <span style="--index: 3"></span>
  <span style="--index: 4"></span>
  <span style="--index: 5"></span>
  <span style="--index: 6"></span>
  <span style="--index: 7"></span>
  <span style="--index: 8"></span>
  <span style="--index: 9"></span>
  <span style="--index: 10"></span>
  <span style="--index: 11"></span>
  <span style="--index: 12"></span>
  <span style="--index: 13"></span>
  <span style="--index: 14"></span>
  <span style="--index: 15"></span>
</div>
```

### One solution

```css
.art {
  --tile-size: clamp(2.5rem, 15vw, 5rem);

  display: grid;
  grid-template-columns: repeat(4, var(--tile-size));
  inline-size: fit-content;
  overflow: hidden;
  border-radius: 1rem;
}

.art span {
  --hue: calc(195deg + var(--index) * 4deg);

  inline-size: var(--tile-size);
  aspect-ratio: 1;
  background:
    linear-gradient(
      calc(120deg + var(--index) * 3deg),
      hsl(var(--hue) 80% 55%),
      hsl(calc(var(--hue) + 45deg) 90% 72%)
    );
  transform: rotate(calc((var(--index) - 7.5) * 0.35deg));
}
```

There is no single correct image. Explain what each variable controls, keep decorative motion off by default, and provide meaningful alternative text when the generated result conveys information.

The formal arithmetic and type rules are documented in [CSS Values and Units](https://www.w3.org/TR/css-values-4/#calc-internal).
