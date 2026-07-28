# Border

A border sits between an element's padding and margin. Unlike padding and margin, it has an explicit visual style.

Every border has three components:

- `border-width`, such as `1px`, `0.125rem`, or `thin`
- `border-style`, such as `solid`, `dashed`, or `dotted`
- `border-color`, such as `hotpink`, `transparent`, or `currentColor`

The shorthand accepts all three:

```css
.box {
  border: 3px solid hotpink;
}
```

The values can appear in any order, but width–style–color is the conventional order.

## Defaults and shorthand behavior

The initial `border-style` is `none`, so a width and color alone do not produce a visible border:

```css
.missing-style {
  /* No visible border because border-style remains none. */
  border-width: 2px;
  border-color: hotpink;
}
```

If only a style is supplied, the omitted values use their defaults:

```css
.default-width-and-color {
  /* medium solid currentColor */
  border: solid;
}
```

The default width is `medium`, and the default color is `currentColor`.

Like other shorthands, `border` resets its component properties:

```css
.card {
  border-color: hotpink;
  border: 2px solid;
}
```

The second declaration resets the color to its default, `currentColor`; the earlier hot-pink value no longer applies. The `border` shorthand also resets `border-image`, so use it knowingly when extending an existing design.

You can set individual physical or logical sides:

```css
.physical {
  border-top: 4px solid tomato;
}

.logical {
  border-block-start: 4px solid tomato;
  border-inline-end-width: 8px;
}
```

Logical sides follow the writing mode, while physical sides remain fixed.

## `currentColor`

`currentColor` refers to the element's computed `color` value. It lets decoration follow text color without repeating a design token:

```html
<style>
  .message {
    color: rebeccapurple;
    border: 2px solid currentColor;
    box-shadow: 0 3px 0 currentColor;
  }

  .message.warning {
    color: darkorange;
  }
</style>

<p class="message">Saved successfully.</p>
<p class="message warning">Check this field.</p>
```

The second message changes its text, border, and shadow together by changing only `color`. Because `border-color` defaults to `currentColor`, writing `border: 2px solid` would produce the same border color.

## Borders participate in layout

Borders are part of the box model. Under `content-box`, they are added outside the declared content size; under `border-box`, they are included inside the declared size.

An `outline` is different:

```css
.button:focus-visible {
  outline: 3px solid Highlight;
  outline-offset: 3px;
}
```

Outlines do not consume layout space and can be drawn outside the border edge. This makes them useful for focus indicators. Do not remove a browser focus outline without supplying an equally visible replacement.

## Border radius

`border-radius` rounds the border box, even when no visible border is present:

```html
<style>
  .box {
    width: 120px;
    height: 80px;
    background: hotpink;
    border-radius: 16px;
  }
</style>

<div class="box"></div>
```

One value applies to all four corners. Four values start at the top-left and move clockwise:

```css
.box {
  border-radius: 8px 16px 32px 64px;
}
```

This expands to:

```css
.box {
  border-top-left-radius: 8px;
  border-top-right-radius: 16px;
  border-bottom-right-radius: 32px;
  border-bottom-left-radius: 64px;
}
```

Two values alternate across opposite corners: the first controls top-left and bottom-right, and the second controls top-right and bottom-left.

Logical corner properties are also available. For example, `border-start-start-radius` addresses the corner where the block-start and inline-start edges meet.

Each corner may have separate horizontal and vertical radii. A slash separates the two sets:

```css
.ellipse-like {
  border-radius: 50% / 30%;
}
```

`border-radius: 50%` makes a square circular and a rectangle elliptical. The radius clips the element's background and border, but it does not automatically clip overflowing descendants. Add an appropriate `overflow` value only when clipping that content is intended.

## Practice

Describe the border produced by this rule in left-to-right horizontal text:

```css
.badge {
  color: royalblue;
  border: solid;
  border-inline-start-width: 8px;
  border-radius: 12px 4px;
}
```

What changes in right-to-left text?

### Solution

All four sides are solid and royal blue. Three sides use the default `medium` width, while the inline-start side is 8px.

The top-left and bottom-right radii are 12px. The top-right and bottom-left radii are 4px.

In right-to-left text, the 8px logical border moves from the left side to the right side. The physical corner pattern from `border-radius` does not mirror; use logical corner properties if the radii should follow reading direction too.
