# Units

The CSS pixel (`px`) is a fixed reference unit commonly used for borders, icons, and precise layout values:

```css
.box {
  width: 1000px;
  margin-top: 32px;
  padding: 8px;
}
```

A CSS pixel is not necessarily one physical device pixel. Browsers map it to the display according to zoom level and device pixel density, giving CSS a stable coordinate system across screens.

## Ems

The `em` is a *relative* unit. On most properties it uses the current element's computed font size. When `em` is itself used for `font-size`, it is relative to the inherited font size from the parent.

If a heading has a font-size of 24px, and we give it a bottom padding of `2em`, we can expect that the element will have 48px of cushion underneath it (2 × 24px).

Reproduce this short example and **change the font size** to observe how the units behave:

```html
<style>
  p {
    /* Change me! */
    font-size: 24px;
    
    padding-bottom: 2em;
    border: 1px solid;
  }
</style>

<p>
  This paragraph has a relative amount of bottom padding!
</p>
```

Here's another example: try changing the font size to see how that affects the child spans:

```html
<style>
  p {
    /* Change me! */
    font-size: 18px;
  }
</style>

<p>
  <span style="font-size: 1em">
    This
  </span>
  <span style="font-size: 0.8em">
    sentence
  </span>
  <span style="font-size: 0.64em">
    gets
  </span>
  <span style="font-size: 0.5em">
    quieter
  </span>
  <span style="font-size: 0.4em">
    and
  </span>
  <span style="font-size: 0.32em">
    quieter
  </span>
</p>
```

Use `em` when a component's proportions should scale with its surrounding text. This is useful for icons, badges, and controls that should grow with their label. Avoid long chains of nested `em` font sizes when that compounding behavior would be difficult to predict.

## Rems

The `rem` unit is quite a lot like the `em` unit, with one crucial difference: **it's always relative to the root element, the `<html>` tag.**

All `rem` lengths use the root element's computed font size. In common default browser settings this is `16px`, but users and user agents can choose a different value.

In the following example, **change the `html` element's font size:**

```html
<style>
  html {
    font-size: 16px;
  }
</style>

<h1>Relative units scale together</h1>
<h2>A short demonstration</h2>
<p>Change the root font size and observe how every rem-based size responds.</p>
```

Notice how *all* the text scales accordingly, when you change the root font size? That's why people like the `rem` unit. No matter where an element is in the DOM tree, the `rem` is consistent.

It behaves consistently and predictably, like pixels, but it respects user preferences when it comes to increasing/decreasing default font sizes.

The fixed root size above is only for demonstration. In production, leaving the root at `100%` preserves the user's preferred default font size. Page zoom still scales pixel values, but a fixed root size can defeat a user's font-size preference.

If you really want to change the baseline font size for rem units, you can do that using percentages:

```css
html {
  /* 20% bigger `rem` values, app-wide! */
  font-size: 120%;
}
```

## Percentages

The percentage unit is often used with width/height, as a way to consume a portion of the available space.

```html
<style>
  .box {
    width: 250px;
    height: 250px;
    background-color: pink;
  }

  .child {
    width: 50%;
    height: 75%;
    background-color: black;
  }
</style>

<div class="box">
  <div class="child"></div>
</div>
```

In this example, we've created a box with a fixed size (250px by 250px), and then added a child with a relative size. When the size of the `.box` element changes, the child will scale accordingly.

The reference used for a percentage depends on the property. Percentage widths normally use the containing block's width. A percentage height needs a definite containing-block height to resolve; otherwise it often behaves like `auto`. Percentage padding and margins use the containing block's inline size, even on the vertical sides.

## Choosing a unit

No single unit is best everywhere. Choose the reference that matches the design relationship:

- Use `rem` for text and spacing that should respond to the user's root font-size preference.
- Use `em` when a value should scale with a component's own text.
- Use `%` when a value should be a portion of its property-specific containing reference.
- Use viewport or container units when the value should respond to a viewport or component boundary.
- Use `px` for small fixed details where font-relative scaling is not the intended relationship.

Accessibility comes from how the whole interface behaves under text resizing, page zoom, narrow viewports, and user overrides—not from banning one unit. Test those conditions instead of converting values mechanically.
