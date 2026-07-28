# Grid Quirks

Grid is consistent once its formatting and sizing rules are visible. The following behaviors often feel surprising because they differ from block layout.

## Margins do not collapse

Adjacent grid-item margins remain separate:

```css
.stack {
  display: grid;
}

.stack > * {
  margin-block: 1rem;
}
```

The space between items becomes `2rem`, not `1rem`. Prefer `gap` for spacing between grid items:

```css
.stack {
  display: grid;
  gap: 1rem;
}

.stack > * {
  margin: 0;
}
```

## Bare text becomes an anonymous item

```html
<div class="grid">
  Unwrapped text
  <span>A selectable item</span>
</div>
```

The text is wrapped in an anonymous grid item. It participates in auto-placement, but there is no element on which to set `grid-column`. Wrap meaningful text explicitly.

Whitespace-only text nodes are not rendered as grid items.

## z-index works on static grid items

Grid items may overlap and a non-`auto` `z-index` creates a stacking context even when the item is not positioned:

```html
<div class="cover">
  <img src="landscape.jpg" alt="" />
  <h1>Field Notes</h1>
</div>

<style>
  .cover {
    display: grid;
  }

  .cover > * {
    grid-area: 1 / 1;
  }

  .cover h1 {
    place-self: end start;
    z-index: 1;
  }
</style>
```

Use `z-index` intentionally; every non-auto value establishes a new stacking context for that item.

## fr rows need a definite amount of space

```html
<section class="panel">
  <header>Header</header>
  <main>Content</main>
</section>

<style>
  .panel {
    display: grid;
    grid-template-rows: 1fr 1fr;
  }
</style>
```

With an automatic container height, there is no predetermined leftover block space to distribute. Flexible rows are therefore influenced by content and may not look like equal halves.

If equal rows must divide a known height, give the container a definite size:

```css
.panel {
  display: grid;
  grid-template-rows: repeat(2, minmax(0, 1fr));
  height: 24rem;
}
```

If the real requirement is simply equal-height content rows, use `grid-auto-rows: 1fr` carefully: the largest content contribution can establish the flexible row size, and all generated rows may become that tall.

## Percentages also need a definite reference

Percentage row sizes resolve against a definite grid-container block size. If that size is indefinite, percentage tracks can behave like `auto` during sizing and may overflow after percentage resolution.

Prefer content-sized rows for documents. Use percentage or flexible rows when the container genuinely has a known block size, such as an application panel.

## The implicit track pattern repeats

```css
.grid {
  grid-auto-rows: 2rem 4rem 6rem;
}
```

The fourth implicit row returns to `2rem`. The pattern can also extend before the explicit grid when placement creates implicit tracks on the start side; use a grid overlay when pattern direction matters.

## Negative lines stop at the explicit grid

`grid-column: 1 / -1` spans the explicit grid. If implicit columns exist beyond it, `-1` does not move to the outermost implicit edge.

Define the desired boundary explicitly, or place an item after the implicit structure is known. Do not treat `-1` as “whatever the grid's final line happens to be.”

## Replaced elements keep intrinsic behavior

Images do not always stretch like ordinary `div` elements. Give media an explicit rule:

```css
.card img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

Only use `height: 100%` when the grid area has an intended height. Otherwise prefer `height: auto` to preserve the image's aspect ratio without cropping.

These are not browser tricks; they follow from Grid's item, alignment, and track-sizing rules.
