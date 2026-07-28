# Containing Blocks

A **containing block** is a rectangle used by a layout calculation. It is not necessarily the element's direct parent, and it is not the same thing as a stacking context, formatting context, or scroll container.

The question “what is this percentage or inset measured against?” is often answered by finding the relevant containing block.

![A containing block defines a rectangle used by layout](../../images/03_rendering_logic_ii_04_01_diagram_showing_the_containing_block.svg)

## Normal-flow boxes

For static, relative, and sticky boxes, the containing block is determined by the surrounding formatting context. In ordinary block layout, a block's containing block is usually formed by the content box of its nearest block-container ancestor.

```html
<style>
  .container {
    width: 320px;
    padding: 24px;
    border: 4px solid;
  }

  .child {
    width: 50%;
    background: lavender;
  }
</style>

<section class="container">
  <div class="child">Half of the containing block's width</div>
</section>
```

The parent happens to establish the containing block here, but “parent” and “containing block” are not synonyms.

## Absolute-position containing blocks

An absolutely positioned box uses the nearest ancestor that establishes an **absolute-position containing block**. Common causes include:

- any ancestor whose `position` is not `static`;
- a transform such as `transform: translate(...)`;
- `perspective` other than `none`;
- layout or paint containment, including `contain: layout`, `contain: paint`, `contain: content`, and `contain: strict`;
- a relevant `will-change` value;
- other properties whose specifications explicitly establish a containing block.

For a non-inline ancestor, the containing block is normally formed by its padding edge:

```html
<style>
  .card {
    position: relative;
    width: 260px;
    height: 160px;
    padding: 20px;
    border: 5px solid;
  }

  .marker {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 32px;
    height: 32px;
    background: deeppink;
  }
</style>

<div class="card">
  <div class="marker"></div>
</div>
```

The marker touches the inner border edge—the padding edge—not the content edge. The card's padding is inside the containing-block rectangle.

If no ancestor establishes an absolute-position containing block, the box uses the **initial containing block**.

## The nearest qualifying ancestor wins

```html
<style>
  .outer {
    position: relative;
    padding: 40px;
    border: 3px solid navy;
  }

  .inner {
    transform: translateZ(0);
    min-height: 120px;
    padding: 24px;
    border: 3px solid silver;
  }

  .marker {
    position: absolute;
    top: 0;
    right: 0;
    width: 24px;
    height: 24px;
    background: tomato;
  }
</style>

<div class="outer">
  <div class="inner">
    <div class="marker"></div>
  </div>
</div>
```

Although `.outer` is positioned, the transform on `.inner` also establishes a containing block and is closer to `.marker`. The marker is therefore anchored to `.inner`.

Do not add `translateZ(0)` as a casual performance hint. It changes containing-block and stacking behavior even when the visual transform is an identity.

## Fixed-position containing blocks

A fixed box does **not** always use the viewport. It uses the nearest ancestor that establishes a fixed-position containing block. Transforms, perspective, layout or paint containment, and certain related properties can do this:

```html
<style>
  .panel {
    transform: translateX(0);
    height: 240px;
    overflow: auto;
  }

  .actions {
    position: fixed;
    right: 0;
    bottom: 0;
  }
</style>

<section class="panel">
  <button class="actions">Save</button>
</section>
```

Here `.actions` is fixed to `.panel`'s coordinate system and can move when `.panel` scrolls. Only when no ancestor establishes a fixed-position containing block does a fixed box fall back to the initial fixed containing block, which is based on the layout viewport in continuous media.

By contrast, `position: relative` alone establishes a containing block for absolute descendants, but not for fixed descendants.

## Four concepts that are easy to mix up

| Concept | Main question it answers |
| --- | --- |
| Containing block | Which rectangle resolves size and position? |
| Formatting context | Which layout rules arrange the participating boxes? |
| Stacking context | Which boxes compare as one atomic painting group? |
| Scroll container and scrollport | Which overflow can be scrolled, and through which viewport? |

One declaration can create several of these at once. For example, `transform` creates a containing block and a stacking context; `overflow: auto` can create a scroll container and an independent formatting context, but does not by itself establish the absolute-position containing block used in the usual badge pattern.

When debugging a misplaced positioned element:

1. Inspect every ancestor, not only the parent.
2. Identify the nearest ancestor that establishes the relevant *absolute* or *fixed* containing block.
3. Check which box edge defines the rectangle.
4. Inspect transforms, containment, filters, and `will-change` before changing inset values.

See the normative [containing-block rules in CSS Positioned Layout](https://www.w3.org/TR/css-position-3/#def-cb).
