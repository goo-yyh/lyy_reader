# CSS Transforms

Transforms change an element's coordinate system after normal layout has positioned it. They can move, rotate, scale, or skew the rendered box without asking surrounding content to reflow.

```css
.card {
  transform: translateY(-8px) rotate(-2deg) scale(1.03);
}
```

The layout slot remains unchanged. This makes transforms useful for motion, but it also means a scaled element can overlap its neighbors.

## Transform functions

### Translation

`translateX`, `translateY`, and `translate` move the rendered element. Lengths are measured in the usual CSS units. A percentage translation is relative to the element's own transform reference box, not its parent:

```css
.popover {
  left: 50%;
  transform: translateX(-50%);
}
```

The `left` declaration moves the popover's layout position to the parent's midpoint. The transform then shifts it by half of its own width.

### Scale

`scale` changes the rendered size around the transform origin:

```css
.thumbnail {
  transform: scale(0.92);
}
```

A negative scale mirrors an axis. A scale of zero collapses the rendered plane and can make interpolation or pointer behavior surprising, so a small positive value is often a better animation endpoint.

Text and borders are rasterized as part of the transformed result. Large scale changes can expose softness or pixel rounding; render close to the final size when crisp text is important.

### Rotation and skew

Rotation uses angle units such as `deg`, `rad`, or `turn`:

```css
.dial {
  transform: rotate(0.125turn);
}
```

`skewX` and `skewY` shear the coordinate system. Skew can be useful for decorative surfaces, but it also distorts text. Applying the skew to a wrapper and the inverse skew to its child keeps the text readable:

```css
.label {
  transform: skewX(-12deg);
}

.label > span {
  display: inline-block;
  transform: skewX(12deg);
}
```

## Order and composition

A transform list is combined into one matrix. Reordering its functions can change the visual result because later operations use an already-transformed coordinate system:

```css
.first {
  transform: translateX(80px) rotate(30deg);
}

.second {
  transform: rotate(30deg) translateX(80px);
}
```

The two elements do not end at the same point. When independent state changes need to control movement, rotation, and scale separately, the individual properties can reduce accidental overwrites:

```css
.chip {
  translate: 0 0;
  rotate: 0deg;
  scale: 1;
}

.chip[data-selected='true'] {
  translate: 0 -4px;
  scale: 1.04;
}
```

The individual properties and the `transform` property still have a defined composition order. Inspect the final computed transform when combining both approaches.

## Transform origin and reference box

`transform-origin` selects the point around which rotation and scaling occur:

```css
.door {
  transform-origin: left center;
  transform: rotateY(-18deg);
}
```

The default is the center of the reference box. `transform-box` controls which box supplies that reference, which is especially important for SVG:

```css
.svg-icon {
  transform-box: fill-box;
  transform-origin: center;
}
```

SVG transform behavior has accumulated historical browser differences. Test the exact SVG structure and keep a visible, untransformed fallback when the transform is essential to meaning.

## Layout, stacking, and containing blocks

A non-`none` transform creates a stacking context. It can also establish the containing block used by positioned descendants, including descendants with `position: fixed`. A supposedly viewport-fixed child can therefore become attached to a transformed ancestor.

Transforms affect hit testing: the clickable region follows the rendered element. This can create a flicker when the same element both listens for `:hover` and moves away from the pointer. Keep the interactive hit target stationary and transform a child.

Non-replaced inline boxes are not reliably transformable as standalone boxes. Use `inline-block` or another layout mode when transforming a piece of inline text.

## Practice

Create a button whose surface rises by `4px` and rotates by `-1deg` on hover or keyboard focus. The hit target must not move, and reduced-motion users should get an immediate state change.

## Solution

```html
<button class="lift-button">
  <span class="lift-button__surface">Save changes</span>
</button>
```

```css
.lift-button {
  padding: 0;
  border: 0;
  border-radius: 0.75rem;
  background: #17324d;
  cursor: pointer;
}

.lift-button__surface {
  display: block;
  padding: 0.75rem 1rem;
  border-radius: inherit;
  color: white;
  background: #2867a3;
  transform: translateY(0) rotate(0);
  transition: transform 180ms ease-out;
}

.lift-button:is(:hover, :focus-visible) .lift-button__surface {
  transform: translateY(-4px) rotate(-1deg);
}

.lift-button:focus-visible {
  outline: 3px solid #ffbf47;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .lift-button__surface {
    transition-duration: 0.01ms;
  }
}
```

The button owns the stable pointer and focus area. Only the child surface moves, so the hover condition cannot invalidate itself.
