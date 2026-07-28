# Padding

Padding is the space between an element's content and its border. It belongs to the element's own box, so it increases the clickable and painted area:

```css
.button {
  padding: 12px 20px;
  background-color: tomato;
}
```

By default, the background is painted through the padding and underneath the border. This makes padding a good way to give text breathing room inside a button, card, or input. Margin serves a different purpose: it separates the entire box from neighboring boxes.

Padding can be assigned by physical side:

```css
.physical {
  padding-top: 20px;
  padding-right: 32px;
  padding-bottom: 40px;
  padding-left: 16px;
}
```

Or by flow-relative side:

```css
.logical {
  padding-block-start: 20px;
  padding-inline-end: 32px;
  padding-block-end: 40px;
  padding-inline-start: 16px;
}
```

Logical properties preserve the relationship to the reading direction when `direction` or `writing-mode` changes.

## Choosing units

Padding accepts non-negative lengths and percentages. Common choices include:

- `px` for a stable amount measured in CSS pixels
- `rem` for spacing tied to the root font size
- `em` for spacing tied to the component's own font size
- `%` for spacing tied to the containing block's inline size

No single unit is always the accessible or correct choice. Browser zoom scales CSS pixels, while user font-size preferences directly influence `rem` and often influence `em`. Choose a unit based on what the spacing should respond to, then test text zoom, page zoom, narrow screens, and long translated content.

An `em`-based button can scale its padding with its label:

```css
.button {
  font-size: 1rem;
  padding-block: 0.65em;
  padding-inline: 1em;
}

.button.large {
  font-size: 1.25rem;
}
```

The large variant gets larger text and proportionally larger padding without repeating the spacing values.

### Percentage padding

Percentage padding has an important rule: every side is resolved from the containing block's **inline size**. In the common horizontal writing mode, that means its width—even for `padding-top` and `padding-bottom`.

```html
<style>
  .container {
    inline-size: 400px;
  }

  .box {
    padding-block-start: 25%;
    border: 2px solid;
  }
</style>

<div class="container">
  <div class="box"></div>
</div>
```

The block-start padding is 100px because it is 25% of the container's 400px inline size. Resizing the container changes that padding.

This rule was once used to manufacture aspect ratios, but `aspect-ratio` now expresses that intent directly:

```css
.thumbnail {
  aspect-ratio: 16 / 9;
}
```

## Shorthand syntax

The `padding` shorthand accepts one to four values:

```css
.one-value {
  /* all four sides */
  padding: 16px;
}

.two-values {
  /* top/bottom | left/right */
  padding: 16px 24px;
}

.three-values {
  /* top | left/right | bottom */
  padding: 12px 24px 20px;
}

.four-values {
  /* top | right | bottom | left */
  padding: 8px 16px 24px 32px;
}
```

With four values, start at the top and move clockwise.

![Illustration of a clock with labeled physical directions.](../../images/02_rendering_logic_i_05_01_illustration_of_a_clock_with_labeled_cardinal_directions.png)

Logical shorthands avoid the clock order:

```css
.logical-card {
  /* block-start | block-end */
  padding-block: 12px 20px;

  /* inline-start | inline-end */
  padding-inline: 16px 24px;
}
```

Padding cannot be negative, and `auto` is not a valid padding value.

## Shorthands reset their longhands

A shorthand writes all of its component properties, including sides that were not visually obvious in the source:

```css
.box {
  padding: 48px;
  padding-block-end: 0;
}
```

The second declaration changes only the block-end side. Reversing the order produces a different result:

```css
.box {
  padding-block-end: 0;
  padding: 48px;
}
```

Here the later shorthand resets every side to 48px, including block end. The same principle applies to other shorthands such as `margin`, `border`, and `background`.

## Practice

Determine the final padding in horizontal writing:

```css
.card {
  padding-block: 12px 20px;
  padding-inline: 1rem 2rem;
  padding: 24px;
  padding-inline-end: 0;
}
```

How does the answer differ between left-to-right and right-to-left text?

### Solution

The later `padding: 24px` resets all four sides, so the first two declarations no longer affect the result.

In left-to-right text, inline end is the right side. The final physical values are `24px 0 24px 24px` in top/right/bottom/left order.

In right-to-left text, inline end is the left side. The final physical values are `24px 24px 24px 0`.
