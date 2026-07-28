# Centering a Positioned Box

Positioning gives us several ways to center a box. The correct method depends on whether the box has a known size, whether it should remain in flow, and which rectangle should be the reference.

## Opposing insets and auto margins

For an absolute or fixed box with a definite size, set equal insets on both sides of each axis and use auto margins:

```html
<style>
  .stage {
    position: relative;
    min-height: 280px;
    border: 2px solid;
  }

  .dialog {
    position: absolute;
    inset: 0;
    width: min(24rem, calc(100% - 32px));
    height: 10rem;
    margin: auto;
    padding: 16px;
    border-radius: 12px;
    background: white;
    box-shadow: 0 12px 40px rgb(0 0 0 / 0.2);
  }
</style>

<div class="stage">
  <section class="dialog" aria-labelledby="dialog-title">
    <h2 id="dialog-title">Centered panel</h2>
    <p>The stage is this box's containing block.</p>
  </section>
</div>
```

`inset: 0` is shorthand for:

```css
.dialog {
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}
```

The opposing insets create extra space around the fixed-size margin box. Auto margins absorb that space equally, centering the box on both axes.

The requirements are:

- `position` is `absolute` or `fixed`;
- both insets on the centered axis are non-`auto` and equal;
- the box does not already consume all available space on that axis;
- both margins on that axis are `auto`.

Use only the relevant pair to center on one axis:

```css
.toast {
  position: fixed;
  right: 0;
  bottom: 24px;
  left: 0;
  width: fit-content;
  max-width: calc(100% - 32px);
  margin-inline: auto;
}
```

## Unknown or content-driven size

Another common pattern places the box's top-left corner at the center and translates it back by half of its **own** size:

```css
.popover {
  position: absolute;
  top: 50%;
  left: 50%;
  max-width: calc(100% - 32px);
  transform: translate(-50%, -50%);
}
```

The two kinds of percentages use different references:

- `top: 50%` and `left: 50%` resolve against the containing block;
- `translate(-50%, -50%)` resolves against the transformed box itself.

This works with content-driven dimensions, but `transform` creates a stacking context and can establish containing blocks for positioned descendants. It can also produce subpixel text rendering. Those side effects may matter in a complex component.

## When positioning is unnecessary

If the centered item should participate in layout, center it with the parent's layout system:

```css
.stage {
  display: grid;
  place-items: center;
  min-height: 280px;
}
```

This is usually the simplest choice for an ordinary card or empty state. Absolute centering is appropriate when the item should overlap other content or when the containing block must remain independent of the centered box's size.

For a real modal dialog, centering is only the visual part. Prefer a native modal `<dialog>` or an accessible dialog implementation so focus, dismissal, background inertness, and top-layer behavior are handled deliberately.

## Stretching instead of centering

If width and height remain `auto`, `inset: 0` stretches an absolute box to the containing block rather than centering a small box:

```css
.scrim {
  position: absolute;
  inset: 0;
  background: rgb(0 0 0 / 0.45);
}
```

That is ideal for a backdrop. Add a definite or content-sized dimension plus auto margins when a smaller centered box is required.

The relevant inset and absolute-size calculations are specified in [CSS Positioned Layout](https://www.w3.org/TR/css-position-3/).
