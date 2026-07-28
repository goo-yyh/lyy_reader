# Height Algorithms

Normal-flow width and height do not use the same automatic algorithm.

A non-replaced block with `width: auto` normally stretches in the inline axis. Its initial `height` is also `auto`, but automatic block size generally grows to accommodate its in-flow content. It is **not** the same thing as `height: min-content`; `auto` is a context-sensitive instruction defined by the current layout mode.

This content-driven behavior is usually what a page needs. Text can wrap, translations can grow, and user-selected font sizes can change:

```html
<style>
  section {
    height: 100px;
    max-width: 300px;
    border: 2px solid;
  }
</style>

<section>
  A fixed height cannot guarantee that an unknown amount of content will fit.
  More text, a narrower screen, or larger fonts can make this content overflow.
</section>
```

An explicit height constrains the box, not its contents. Overflow remains visible by default and can overlap later content.

For a lower bound that can still grow, prefer `min-height` or its logical equivalent:

```css
.card {
  min-block-size: 8rem;
}
```

Use a fixed height when the dimension itself is part of the requirement—for example, a known-size media viewport—not as a guess about how much space text will need.

## Percentage heights need a definite reference

A percentage width can usually resolve because a normal block's containing block has a definite inline size. Block size is often content-dependent, so percentage heights have an extra requirement.

```html
<style>
  .parent {
    height: 400px;
  }

  .child {
    height: 50%;
  }
</style>

<div class="parent">
  <div class="child">I am 200px tall.</div>
</div>
```

The parent provides a definite 400px height, so the child's 50% resolves to 200px.

If the containing block's height is `auto` and depends on its content, a normal-flow percentage height cannot use it as a reference. The percentage behaves as `auto`:

```css
.parent {
  height: auto;
}

.child {
  height: 50%; /* behaves as auto in this context */
}
```

This prevents a circular calculation in which the child asks for a percentage of the parent while the parent asks its children how tall it should be.

### A percentage-height chain

When percentage sizing is required, every relevant containing block up to a definite base must have a resolvable height:

```css
html,
body,
#app {
  height: 100%;
}

body {
  margin: 0;
}

.app-shell {
  min-height: 100%;
}
```

The root element's percentage height is based on the initial containing block. `body` resolves against `html`, `#app` resolves against `body`, and `.app-shell` can finally resolve against `#app`.

The ID is only an example; include exactly the wrapper elements your application actually renders. Missing one link in the chain makes a descendant percentage block size indefinite again.

## Viewport units

When the viewport itself is the intended reference, viewport units avoid the ancestor chain:

```css
.page {
  min-height: 100vh;
  min-height: 100svh;
}
```

Modern CSS distinguishes several viewport heights:

- `100lvh` uses the **large** viewport, as if retractable browser controls were hidden.
- `100svh` uses the **small** viewport, as if those controls were visible.
- `100dvh` uses the **dynamic** viewport and changes as the controls expand or retract.
- `100vh` is the legacy/default viewport unit and is defined in modern specifications relative to the large viewport.

`svh` is stable and helps ensure content is not hidden behind expanded browser controls, but it may leave extra room after the controls retract. `dvh` tracks the visible viewport more closely, but can trigger resizing while the user scrolls. Choose based on whether stability or exact visible-height tracking matters more.

The earlier `100vh` declaration in the example is a fallback for browsers that do not understand the newer unit. A later supported declaration wins.

The [CSS Values specification](https://www.w3.org/TR/css-values-4/#viewport-relative-lengths) defines the large, small, and dynamic variants.

## A sticky footer without a fixed content height

A common page shell should keep the footer near the bottom when content is short and push it below the viewport when content is long:

![A page with plenty of content and a footer after it.](../../images/02_rendering_logic_i_10_01_illustration_of_a_website_with_a_lot_of_content_and_a_footer_stuck_to_the_bottom_of_the_screen.png)

![A short page whose footer still reaches the bottom of the viewport.](../../images/02_rendering_logic_i_10_02_illustration_of_a_website_with_a_bit_of_content_and_a_footer_stuck_to_the_bottom_of_the_screen.png)

Use a minimum viewport height plus Flexbox:

```html
<style>
  body {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    min-height: 100dvh;
    margin: 0;
  }

  main {
    flex: 1;
  }
</style>

<header>Site header</header>
<main>Page content</main>
<footer>Site footer</footer>
```

`min-height` supplies at least one viewport of space but still allows the body to grow. `main` consumes any free space in the flex column, pushing the footer down only when that free space exists. Long content remains in normal flow and pushes the footer after it.

Absolute positioning is a poor default for this pattern because it removes the footer from normal flow and can make it overlap content.

## Practice

Predict the child's height in each case:

```css
.parent {
  height: auto;
}

.child {
  height: 50%;
  min-height: 120px;
}
```

1. The child's content naturally needs 80px.
2. The parent changes to `height: 400px`.
3. In the second case, the child changes to `height: 75%` and `max-height: 240px`.

### Solution

1. The 50% height behaves as `auto` because the parent has no definite height. The automatic 80px result is then raised by `min-height` to 120px.
2. The percentage resolves to 200px. That is above the 120px minimum, so the used height is 200px.
3. Seventy-five percent of 400px is 300px, but `max-height` constrains it to 240px.
