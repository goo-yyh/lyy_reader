# Absolute Positioning

Absolute positioning is useful when a box must be placed independently of normal flow: a badge on a card, a decorative layer, or a control anchored to a known edge.

It changes two things at once:

1. The box is taken out of flow, so it no longer reserves space or contributes to the size of its normal-flow parent.
2. The box is sized and placed inside an **absolute-position containing block**.

## Out of flow

```html
<style>
  .notice {
    position: absolute;
    top: 0;
    right: 0;
    width: 8rem;
    padding: 8px;
    background: gold;
  }
</style>

<aside class="notice">Maintenance at 20:00</aside>
<p>This paragraph is laid out as if the aside did not occupy space.</p>
```

The paragraph can run underneath the notice. Absolute positioning is therefore a poor way to build the primary structure of a page: use Flexbox or Grid when siblings should make room for one another.

If an absolutely positioned element is the only child that would give its parent height, the parent may appear to collapse:

```html
<style>
  .parent {
    border: 3px solid;
  }

  .child {
    position: absolute;
    width: 120px;
    height: 80px;
    background: hotpink;
  }
</style>

<div class="parent">
  <div class="child"></div>
</div>
```

The border still has its own thickness, but the child does not contribute to the parent's automatic height. Fix the component's structure rather than adding a mystery height: keep a sizing element in flow, use an aspect ratio, or choose Grid when the layers should share one cell.

```css
.layered-card {
  display: grid;
}

.layered-card > * {
  grid-area: 1 / 1;
}
```

## Placement inside a containing block

The `top`, `right`, `bottom`, and `left` properties are insets from the corresponding edges of the containing block. Their percentages resolve against the containing block's size in the relevant axis.

```html
<style>
  .card {
    position: relative;
    width: 240px;
    min-height: 140px;
    padding: 16px;
    border: 2px solid;
  }

  .badge {
    position: absolute;
    top: 12px;
    right: 12px;
    padding: 4px 8px;
    background: gold;
  }
</style>

<article class="card">
  <span class="badge">New</span>
  <h2>Notebook</h2>
  <p>Dot grid, 192 pages.</p>
</article>
```

Here `.card` establishes the containing block. For a non-inline ancestor, the containing block is normally formed by its **padding edge**, so `right: 12px` measures inward from that edge.

![A percentage inset is resolved against the containing block](../../images/03_rendering_logic_ii_02_01_width_percentage.png)

If no ancestor establishes an absolute-position containing block, the initial containing block is used. Do not assume the direct parent is the coordinate system; inspect the ancestor chain.

## The static position

Insets default to `auto`. When both insets on an axis are `auto`, the browser uses a **static-position rectangle** derived from where the box would have participated in layout:

```html
<p>
  Before
  <span class="label">absolute, no insets</span>
  after
</p>

<style>
  .label {
    position: absolute;
    padding: 2px 6px;
    background: lavender;
  }
</style>
```

The label starts near its hypothetical inline position, but it is still out of flow: “after” is laid out without reserving room for it. This behavior can be useful, but explicit anchoring is easier to maintain.

## Sizing rules

An absolute box can be sized explicitly:

```css
.panel {
  position: absolute;
  width: 18rem;
  height: 12rem;
}
```

It can also be stretched by setting both insets on an axis while leaving that axis's size `auto`:

```css
.backdrop {
  position: absolute;
  inset: 0;
}

.bottom-sheet {
  position: absolute;
  right: 16px;
  bottom: 16px;
  left: 16px;
  min-height: 8rem;
}
```

For `.bottom-sheet`, `left` and `right` define the available inline space. Padding and borders still participate in the box model, so `box-sizing: border-box` can make explicit dimensions easier to reason about.

When both inline insets and `width` are `auto`, a non-replaced absolute box uses an automatic, content-sensitive size rather than the usual full-width block behavior. Long unbreakable content can still overflow, so apply appropriate constraints:

```css
.tooltip {
  position: absolute;
  max-width: min(24rem, calc(100vw - 2rem));
  overflow-wrap: anywhere;
}
```

## Practical boundaries

Absolute positioning works well for:

- a badge or icon anchored inside a component;
- decorative layers that must not affect sizing;
- multiple visual layers sharing a known rectangle;
- an overlay whose containing block and clipping behavior are intentional.

It is not a complete tooltip, menu, or dialog strategy. Those interfaces also need collision handling, keyboard interaction, focus management, and accessible semantics. Their ability to escape clipping and stacking depends on DOM ancestry, containing blocks, stacking contexts, and—in some cases—the browser's top layer.

The detailed sizing and static-position rules are defined by [CSS Positioned Layout](https://www.w3.org/TR/css-position-3/).
