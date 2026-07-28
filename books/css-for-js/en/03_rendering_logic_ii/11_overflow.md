# Overflow

Overflow exists when content extends beyond a box. It can be:

- **ink overflow**, such as a shadow that paints outside the border;
- **scrollable overflow**, such as text or a child box that needs more layout space.

The `overflow` properties control whether scrollable overflow is visible, clipped, or reachable by scrolling.

## Why overflow happens

Block boxes normally grow in the block direction, so a fixed or maximum height is a common trigger:

```html
<style>
  .summary {
    max-height: 6rem;
    border: 3px solid;
  }
</style>

<div class="summary">
  <strong>Name:</strong>
  Pablo Diego José Francisco de Paula Juan Nepomuceno María de los
  Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
```

Other causes include a fixed-width child, an unbreakable string, intrinsic media dimensions, transforms, negative margins, and minimum-size rules in Flexbox or Grid.

Visible overflow does not make following siblings reserve extra space:

```html
<div class="summary">Long content that exceeds the maximum height…</div>
<p>This paragraph still starts after the summary's used box.</p>
```

The overflow can therefore cover later content. The correct response is not always clipping: first decide whether the container should grow, wrap, scroll, or genuinely hide the excess.

## The five values

`overflow` is a shorthand for `overflow-x` and `overflow-y`.

| Value | Clips overflow? | User scrolling? | Script/focus scrolling? | Scroll container? |
| --- | --- | --- | --- | --- |
| `visible` | No | No local scroller | No | No |
| `hidden` | Yes | No ordinary scrollbar/gesture | Yes | Yes |
| `clip` | Yes | No | No | No |
| `scroll` | Yes | Yes | Yes | Yes |
| `auto` | When needed | When needed | Yes | Yes |

### `visible`

This is the initial value. Content can paint outside the padding edge:

```css
.callout {
  overflow: visible;
}
```

Use it when overflow is intentional, such as a shadow or decoration, and when it does not make content unreadable or create unwanted document scrolling.

### `auto`

Use `auto` when the box should gain a scrolling mechanism only if its content does not fit:

```css
.log {
  max-height: 16rem;
  overflow: auto;
  overscroll-behavior: contain;
}
```

A constrained size is usually necessary; without one, a block can often keep growing instead of overflowing.

### `scroll`

`scroll` creates a scrolling mechanism whether or not overflow currently exists:

```css
.results {
  height: 16rem;
  overflow-y: scroll;
  scrollbar-gutter: stable;
}
```

Scrollbar presentation depends on the operating system and input settings. `scrollbar-gutter: stable` can reserve gutter space for classic scrollbars and reduce layout shifts, but overlay scrollbars may still look different.

![Classic scrollbars can be visible on both axes](../../images/03_rendering_logic_ii_11_01_visible_scrollbars_in_both_directions.png)

### `hidden`

`hidden` clips at the padding box and suppresses ordinary user scrolling, but the element remains a scroll container:

```html
<style>
  .strip {
    width: 12rem;
    overflow: hidden;
    white-space: nowrap;
  }
</style>

<div class="strip" id="strip">
  One two three four five six seven eight
</div>

<script>
  document.querySelector('#strip').scrollLeft = 80;
</script>
```

Script, fragment navigation, `scrollIntoView()`, or focus movement can change its scroll position. This distinction matters for both behavior and sticky positioning.

### `clip`

`clip` clips at the **overflow clip edge** and forbids scrolling by any mechanism:

```css
.decorative-frame {
  overflow: clip;
  overflow-clip-margin: 4px;
}
```

Unlike `hidden`, `clip` does not create a scroll container and does not establish a new formatting context. If float containment or margin-collapsing isolation is also required, combine it with `display: flow-root`:

```css
.cropped-component {
  display: flow-root;
  overflow: clip;
}
```

Do not use `clip` when focusable or essential content might extend outside the visible area; there is no scrolling mechanism to reveal it.

## Axis-specific values have computed-value coupling

This looks like “hide horizontally, remain visible vertically”:

```css
.wrapper {
  overflow-x: hidden;
  overflow-y: visible;
}
```

It does not compute that way. When one axis is neither `visible` nor `clip`, `visible` on the other axis computes to `auto`. Similarly, `clip` can compute to `hidden` when paired with a scrollable value.

The non-scrollable pair can be expressed with `clip` and `visible`:

```css
.decorative-band {
  overflow-x: clip;
  overflow-y: visible;
}
```

Test the exact design and inspect computed values. If content is interactive, clipping one axis can still make focus or hit targets inaccessible.

## Formatting-context side effect

For block containers, `auto`, `scroll`, and `hidden` establish an independent block formatting context. This prevents floats from protruding into the scroller and avoids rewrapping content on every scroll step.

That side effect is separate from:

- being a containing block for positioned descendants;
- creating a stacking context;
- being a scroll container.

Do not use the terms interchangeably.

## Choosing a response to overflow

1. Let the box grow when all content should remain visible.
2. Allow wrapping with `overflow-wrap: anywhere` for unbreakable text.
3. Constrain media with `max-width: 100%; height: auto`.
4. Use `min-width: 0` on Flex/Grid children that must be allowed to shrink.
5. Use `auto` for independently scrollable content.
6. Use `hidden` only when programmatic scrolling is acceptable.
7. Use `clip` for intentional, non-interactive cropping.
8. Never hide essential content merely to remove a scrollbar.

The precise value definitions are in [CSS Overflow](https://www.w3.org/TR/css-overflow-3/#overflow-properties).
