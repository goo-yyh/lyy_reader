# Relative Positioning

![Rendering Logic II cover](../../images/03_rendering_logic_ii_01_cover.png)

The `position` property selects a positioning scheme. Its initial value is `static`; `relative`, `absolute`, `fixed`, and `sticky` make the box a **positioned box** and allow the inset properties to affect it.

| Value | In normal flow? | What the insets refer to |
| --- | --- | --- |
| `static` | Yes | Insets do not apply |
| `relative` | Yes | The box's original position |
| `absolute` | No | Its absolute-position containing block |
| `fixed` | No | Its fixed-position containing block |
| `sticky` | Yes | Its nearest scrollport, constrained by its containing block |

This chapter starts with the smallest change: `position: relative`.

## Layout first, visual offset second

A relatively positioned box is laid out exactly where a static box would have been. The browser then offsets the painted box without moving later siblings or reclaiming its original space.

```html
<style>
  .card {
    width: 180px;
    padding: 12px;
    border: 2px solid;
  }

  .shifted {
    position: relative;
    inset-block-start: 16px;
    inset-inline-start: 24px;
    background: mistyrose;
  }
</style>

<div class="card shifted">Shifted visually</div>
<div class="card">Still uses the original layout position</div>
```

The second card does not move down or sideways. The first card's original slot remains reserved, so the two boxes may overlap.

This differs from margin:

```css
.moves-layout {
  margin-block-start: 16px;
}

.moves-only-itself {
  position: relative;
  inset-block-start: 16px;
}
```

Margins participate in layout. Relative insets are a post-layout offset, although the moved box can enlarge an ancestor's **scrollable overflow area**.

## Insets and direction

The physical properties are `top`, `right`, `bottom`, and `left`. The `inset` shorthand sets all four:

```css
.note {
  position: relative;
  top: -4px;
  left: 8px;
}

.overlay {
  position: absolute;
  inset: 0;
}
```

For interfaces that support multiple writing modes or text directions, prefer flow-relative properties:

```css
.badge {
  position: relative;
  inset-block-start: -0.25em;
  inset-inline-start: 0.5em;
}
```

`inset-block-start` means “the start edge of the block axis”; `inset-inline-start` follows the writing direction. This avoids hard-coding “top” and “left” when those directions are not part of the design requirement.

If both opposing insets on an axis are non-`auto`, one side wins according to the writing direction. Avoid relying on that conflict; normally set one inset per axis for relative positioning.

## A containing block for descendants

`position: relative` has another important effect: it establishes an absolute-position containing block for positioned descendants.

```html
<style>
  .avatar {
    position: relative;
    width: 80px;
    height: 80px;
  }

  .status {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: limegreen;
  }
</style>

<div class="avatar">
  <img src="/images/avatar.png" alt="Ada">
  <span class="status" aria-label="Online"></span>
</div>
```

The avatar does not move, but it becomes the coordinate reference for `.status`. This is why a seemingly inert `position: relative` often appears on component wrappers.

## Stacking behavior

A relative box with `z-index: auto` does not create its own stacking context. Giving it an integer `z-index` does:

```css
.toolbar {
  position: relative;
  z-index: 1;
}
```

That distinction matters when descendants compete with content outside the toolbar. Stacking contexts are covered in detail later.

## Choosing the right tool

Use relative positioning when:

- an element should keep its original space but be nudged visually;
- a component needs a containing block for absolute descendants;
- a positioned box needs a local `z-index`.

Use margin, padding, Flexbox, or Grid when surrounding layout should react. Use `transform: translate(...)` for animation-oriented movement; transforms have different effects on containing blocks, stacking, and hit testing.

The normative model is defined in [CSS Positioned Layout](https://www.w3.org/TR/css-position-3/).
