# Alignment

Grid alignment happens at two different levels:

1. align the **tracks inside the container** with `*-content`;
2. align the **items inside their grid areas** with `*-items` and `*-self`.

The inline axis uses `justify-*`; the block axis uses `align-*`. In a left-to-right horizontal writing mode, those usually correspond to horizontal and vertical, but logical axes make the rules work in other writing modes too.

## Aligning the track collection

Suppose fixed-width columns use less space than their container:

```html
<div class="palette">
  <div>Coral</div>
  <div>Mint</div>
  <div>Ink</div>
</div>

<style>
  .palette {
    display: grid;
    grid-template-columns: repeat(3, 6rem);
    justify-content: center;
    gap: 1rem;
    min-height: 12rem;
    align-content: end;
  }
</style>
```

`justify-content` positions the full set of columns in leftover inline space. `align-content` positions the full set of rows in leftover block space.

![A grid whose columns are aligned inside the container](../../images/08_css_grid_05_01_the_grid_above_visualized_in_the_devtools.png)

Useful values include `start`, `end`, `center`, `space-between`, `space-around`, and `space-evenly`. Distributed values change the space between tracks; they are different from `gap`, which remains a fixed minimum gutter.

If flexible tracks already consume all available space, there may be no free space for `justify-content` to move.

## Aligning every item

```html
<div class="board">
  <button>Short</button>
  <button>A longer label</button>
  <button>Third</button>
</div>

<style>
  .board {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: 6rem;
    justify-items: center;
    align-items: end;
  }
</style>
```

`justify-items` aligns each item inside its own area on the inline axis. `align-items` does the same on the block axis.

![Items aligned within their separate grid areas](../../images/08_css_grid_05_03_the_grid_above_visualized_in_the_devtools.png)

The initial behavior for ordinary non-replaced grid items is usually stretch. Selecting `start`, `center`, or `end` switches the auto-sized item to content-based sizing in that axis. Images and other replaced elements generally preserve their natural dimensions unless stretch is requested.

The paired shorthand is concise:

```css
.board {
  place-items: end center;
  /* align-items: end; justify-items: center; */
}
```

With one value, `place-items: center` applies `center` to both axes.

## Aligning one item

Use `justify-self` and `align-self` to override a single grid item:

```html
<div class="panel">
  <div>Default</div>
  <button class="dismiss">Close</button>
</div>

<style>
  .panel {
    display: grid;
    grid-template-columns: 1fr auto;
    grid-auto-rows: 5rem;
    align-items: stretch;
  }

  .dismiss {
    place-self: start end;
  }
</style>
```

`place-self` follows the same block-axis-then-inline-axis order.

Auto margins are another item-level tool. In the relevant axis, they absorb free space inside the item's grid area:

```css
.actions {
  margin-inline-start: auto;
}
```

## Safe alignment

Centering a large item in a small area can push content past both edges, making the start edge unreachable in some scrolling situations. The `safe` keyword asks the browser to fall back to start alignment if the preferred alignment would overflow:

```css
.dialog {
  justify-self: safe center;
}
```

Use it when preserving access to the beginning of content matters more than perfect centering.

## Baseline alignment

`align-items: baseline` aligns the text baselines of items in the same row alignment context, which is useful for labels or cards with different font sizes:

```css
.form-row {
  display: grid;
  grid-template-columns: 10rem minmax(0, 1fr);
  align-items: baseline;
  gap: 1rem;
}
```

Baseline alignment is about typographic reference lines, not equal heights.

## Choosing the correct property

Use this diagnostic:

- Are all tracks too far left, right, high, or low? Use `justify-content` or `align-content`.
- Is every item misplaced inside its own area? Use `justify-items` or `align-items`.
- Is only one item different? Use `justify-self`, `align-self`, or `place-self`.
- Do you need consistent distance between tracks? Use `gap`.

Most alignment bugs come from choosing the wrong level, not the wrong keyword.
