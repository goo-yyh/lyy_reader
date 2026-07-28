# Sticky Positioning

`position: sticky` keeps a box in normal flow, then adjusts its visual offset to keep it within a rectangle derived from the **nearest scrollport** and its **containing block**.

It does not switch from `relative` to `fixed`. Sticky positioning is its own algorithm:

- the box's original space remains reserved;
- one or more non-`auto` insets define the sticky constraint on an axis;
- the nearest ancestor scroll container supplies the scrollport;
- the containing block prevents the sticky box from leaving its layout section;
- the sticky box always creates a stacking context.

## A sticky section heading

```html
<style>
  .document-section {
    min-height: 60vh;
    border-block-start: 1px solid silver;
  }

  .document-section h2 {
    position: sticky;
    top: 0;
    z-index: 1;
    margin: 0;
    padding: 8px 16px;
    background: white;
  }
</style>

<section class="document-section">
  <h2>Introduction</h2>
  <p>Long section content…</p>
</section>

<section class="document-section">
  <h2>Implementation</h2>
  <p>More long section content…</p>
</section>
```

Each heading sticks to the top edge while its own section passes through the scrollport. When the section's block-end edge arrives, the heading moves away with it. This is the containing-block constraint, not awareness of the next heading.

## Insets define the sticky view rectangle

At least one inset on the desired axis must be non-`auto`:

```css
.toolbar {
  position: sticky;
  top: 12px;
}
```

`top: 12px` means the toolbar's margin box should not move closer than 12px to the scrollport's top edge while sticky constraints apply. It is not a permanent 12px translation.

If both insets on an axis are `auto`, the box behaves like relative positioning on that axis. Logical properties express the same intent across writing modes:

```css
.toolbar {
  position: sticky;
  inset-block-start: 12px;
}
```

Negative insets are valid and can delay or partially hide the stuck state, but ensure important content and focus indicators remain visible.

## The nearest scroll container wins

```html
<style>
  .panel {
    max-height: 240px;
    overflow: auto;
    border: 2px solid;
  }

  .panel-header {
    position: sticky;
    top: 0;
    background: white;
  }
</style>

<section class="panel">
  <h2 class="panel-header">Activity</h2>
  <p>Scrollable panel content…</p>
  <p>More panel content…</p>
</section>
```

The header sticks to `.panel`'s scrollport, not the document viewport.

An ancestor with `overflow: hidden` also creates a scroll container and can become the sticky reference even if the user cannot scroll it normally. `overflow: clip` does not create a scroll container.

## Sticky remains in flow

Compare sticky and fixed:

```html
<style>
  .stack {
    border: 2px solid;
  }

  .item {
    min-height: 80px;
  }

  .item:first-child {
    position: sticky;
    top: 0;
    background: mistyrose;
  }
</style>

<div class="stack">
  <div class="item">Sticky and still reserving space</div>
  <div class="item">Second item</div>
  <div class="item">Third item</div>
</div>
```

The first item contributes to `.stack`'s height and the later items begin after its original position. A fixed or absolute item would be out of flow and reserve no space.

## Horizontal stickiness

Sticky constraints work on the inline axis too. A table's first column can remain visible while its wrapper scrolls horizontally:

```css
.table-scroller {
  overflow: auto;
}

th:first-child,
td:first-child {
  position: sticky;
  left: 0;
  background: white;
}

thead th {
  position: sticky;
  top: 0;
  z-index: 2;
  background: white;
}

thead th:first-child {
  z-index: 3;
}
```

The corner header needs the highest local level because it overlaps both sticky rows and sticky columns. Keep table semantics intact and verify keyboard focus and zoom.

## Prevent sticky headers from covering targets

A sticky application header can obscure fragment-navigation and focused targets. Reserve scroll space:

```css
html {
  scroll-padding-top: var(--header-height);
}

[id] {
  scroll-margin-top: var(--header-height);
}
```

If header height changes with wrapping or zoom, avoid a stale hard-coded value. Prefer a stable layout, a responsive custom property, or measurement when necessary.

## Conditions for visible movement

A valid sticky declaration may appear not to move when:

- neither inset on the desired axis is set;
- the nearest scroll container never scrolls;
- the containing block is too short to provide travel distance;
- the sticky box is as large as or larger than its available sticky view rectangle;
- Flexbox or Grid stretches the box so no movement remains;
- another layer paints over it;
- an unexpected ancestor created the nearest scroll container.

These are constraint outcomes, not evidence that the browser “ignored” `position: sticky`.

The sticky view rectangle and nearest-scrollport behavior are defined in [CSS Positioned Layout](https://www.w3.org/TR/css-position-3/#sticky-pos).
