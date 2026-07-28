# Fluid Grids

A fluid grid changes its track count and track widths from the space it actually receives. It can often remove media queries from card collections while preserving a meaningful minimum card size.

## Intrinsic sizing first

Grid track sizing combines available space with each item's intrinsic contribution:

- `min-content` is approximately the narrowest size without avoidable overflow.
- `max-content` is the ideal unwrapped size.
- `fit-content(limit)` grows toward `max-content` but stops at the limit when space allows.
- `auto` uses content-sensitive minimum and maximum behavior.

```html
<div class="toolbar">
  <strong>Project Atlas</strong>
  <span>Three selected items</span>
  <button>Export report</button>
</div>

<style>
  .toolbar {
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr) fit-content(12rem);
    gap: 1rem;
  }
</style>
```

The middle track absorbs remaining space and is allowed to shrink. The outside tracks remain tied to their content.

## Defining a range with minmax()

```css
.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(12rem, 1fr));
  gap: 1rem;
}
```

Each card track wants at least `12rem` and may grow to an equal share of free space. Because the repetition count is fixed at three, the grid will overflow if the container cannot hold three minimum tracks plus two gaps.

`minmax()` does not automatically add or remove columns. For that, use an auto repetition.

## auto-fill

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
  gap: 1rem;
}
```

When the container has a definite or constrained inline size, `auto-fill` creates as many repeated tracks as fit at their minimum size. If the item count is smaller than the track count, the empty tracks remain and still participate in sizing.

This can be useful when the design reserves stable slots, such as a schedule with empty positions.

## auto-fit

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  gap: 1rem;
}
```

`auto-fit` starts like `auto-fill`, then collapses empty repeated tracks after item placement. Their adjacent gaps collapse too. Existing cards therefore expand into space that would otherwise belong to empty columns.

A quick rule:

- choose `auto-fill` when empty slots should remain;
- choose `auto-fit` when existing items should stretch into unused slots.

With enough items to occupy every generated track, both produce the same geometry.

## Protecting narrow containers

The common pattern has one edge case: a `12rem` minimum itself can be wider than a very narrow containing block. Put the container limit into the minimum:

```css
.cards {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  gap: 1rem;
}
```

`min(100%, 12rem)` means “prefer a `12rem` minimum, but never make the minimum wider than the grid container.”

The `1fr` maximum is valid because flexible values are allowed in the maximum position of `minmax()`, not the minimum position.

## A complete card grid

```html
<section class="cards" aria-label="Team">
  <article>
    <h2>Ada</h2>
    <p>Design systems</p>
  </article>
  <article>
    <h2>Lin</h2>
    <p>Accessibility engineering</p>
  </article>
  <article>
    <h2>Sam</h2>
    <p>Performance</p>
  </article>
</section>

<style>
  .cards {
    display: grid;
    grid-template-columns:
      repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
    gap: clamp(0.75rem, 2vw, 1.5rem);
  }

  .cards article {
    min-width: 0;
    padding: 1rem;
    border: 1px solid #bbb;
    border-radius: 0.75rem;
  }
</style>
```

The layout responds to the section's width, not necessarily the viewport width. It therefore also works inside a sidebar, split pane, or component container.

## Fluid layout or breakpoint?

Use fluid repetition when the decision is purely geometric: “add a column whenever another acceptable card fits.”

Use a media or container query when the design changes meaningfully:

- navigation controls change form;
- reading order or hierarchy changes;
- a card switches from horizontal to vertical;
- the minimum acceptable size depends on more than available width.

Fluid techniques and breakpoints can be combined:

```css
.gallery {
  --card-min: 11rem;
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, var(--card-min)), 1fr));
  gap: 1rem;
}

@media (width >= 64rem) {
  .gallery {
    --card-min: 16rem;
  }
}
```

## Avoiding grid blowout

A long URL, code sample, or unbreakable label may still force a track wider. A bare `1fr` has an automatic minimum, often influenced by min-content. Use the fixes at the correct level:

```css
.layout {
  grid-template-columns: minmax(0, 1fr) 18rem;
}

.layout > main {
  min-width: 0;
}

.layout pre {
  overflow: auto;
}
```

The track may shrink, the item may shrink, and the genuinely wide content owns its scrollbar. Fluid does not mean “nothing can ever overflow”; it means the layout has explicit, content-aware rules for adapting.
