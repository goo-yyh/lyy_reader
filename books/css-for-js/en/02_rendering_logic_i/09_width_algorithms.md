# Width Algorithms

A normal block often fills its containing block, but its initial `width` is `auto`, not `100%`.

That distinction becomes visible when margins are added:

```html
<style>
  h1 {
    width: 100%;
    margin-inline: 16px;
    background: chartreuse;
  }
</style>

<h1>Hello World</h1>
```

In horizontal writing, a normal block's used width is constrained by an equation equivalent to:

```text
margin-left + border-left + padding-left + width
+ padding-right + border-right + margin-right
= containing block width
```

With `width: auto`, the layout algorithm solves for the remaining space. With `width: 100%`, the width is resolved first from the containing block; the two 16px margins are then added, so the outer box overflows by 32px. `box-sizing: border-box` can include padding and border in the percentage, but margin always remains outside.

The behavior of `auto` depends on the layout context. For a non-replaced block in normal flow, it usually produces a stretch-fit inline size. It does not mean “100%” in every context.

`width` is a physical property. Its flow-relative equivalent is `inline-size`, which maps to width in horizontal writing and height in vertical writing.

## Extrinsic and intrinsic sizing

A fixed length or percentage is primarily **extrinsic**: it derives the size from an outside constraint such as the containing block.

Intrinsic sizes derive from the box's content. CSS exposes three useful sizing keywords.

### `min-content`

`min-content` uses the smallest inline size the content can take without avoidable overflow. Text wraps at every available soft wrap opportunity:

```html
<style>
  h2 {
    width: min-content;
    background: fuchsia;
  }
</style>

<h2>This heading becomes very narrow</h2>
```

The result is often about as wide as the longest unbreakable segment. A long URL or identifier can therefore make `min-content` wider than expected. Properties such as `overflow-wrap` and `hyphens` can change the available wrap opportunities and therefore change the intrinsic size.

### `max-content`

`max-content` uses the content's preferred inline size when no soft line wrapping is performed:

```html
<style>
  h2 {
    width: max-content;
    background: mediumspringgreen;
  }
</style>

<h2>This heading stays on one line whenever the text itself allows it</h2>
```

The box does not shrink merely because its container is narrower, so it can overflow. This is useful for short labels or measurements, but unsafe as the only rule for arbitrary content.

### `fit-content`

`fit-content` chooses a content-based size while respecting the available space. Its conceptual formula is:

```text
min(max-content, max(min-content, stretch-fit))
```

In plain language:

- Never become narrower than `min-content`.
- Prefer the available stretch-fit size when content needs it.
- Never become wider than `max-content`.

```html
<style>
  h2 {
    box-sizing: border-box;
    width: fit-content;
    max-width: 100%;
    padding: 0.5rem;
    background: peachpuff;
  }
</style>

<h2>Short</h2>
<h2>A heading that can wrap when its container becomes narrow</h2>
```

For short content, the background hugs the text like `max-content`. For longer content, the box grows only to the available width and the text wraps. If the minimum intrinsic size itself is larger than the available space, overflow is still possible.

The [`fit-content` reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/fit-content) includes the formal formula and the distinction between the sizing keyword and related functions.

## Replaced elements have natural sizes

Images, videos, and other replaced elements can contribute a natural width, height, and aspect ratio:

```css
img {
  display: block;
  max-inline-size: 100%;
  block-size: auto;
}
```

With an automatic width, an image can use its natural dimensions. `max-inline-size: 100%` prevents it from growing wider than its container, and `block-size: auto` preserves the intrinsic aspect ratio when the inline size is constrained.

## Minimum and maximum constraints

`min-width` and `max-width`, or their logical equivalents, constrain the preferred size:

```html
<style>
  .panel {
    inline-size: 50%;
    min-inline-size: 12rem;
    max-inline-size: 24rem;
    margin-inline: auto;
    border: 2px solid hotpink;
  }
</style>

<div class="panel">Resizable content</div>
```

The panel aims for half of its containing block, never becomes narrower than 12rem, and never becomes wider than 24rem.

When constraints conflict:

1. A minimum size overrides the preferred size.
2. A maximum size also overrides the preferred size.
3. If the minimum exceeds the maximum, the minimum wins.

Constraints let a component combine fluid sizing with readable limits instead of assuming one viewport or one amount of content.

## Practice

Suppose a heading has:

- a `min-content` width of 160px
- a `max-content` width of 620px
- 480px of stretch-fit available space

What used width does each declaration request?

```css
.a {
  width: min-content;
}

.b {
  width: max-content;
}

.c {
  width: fit-content;
}
```

### Solution

- `.a` requests 160px.
- `.b` requests 620px and therefore overflows the 480px available space.
- `.c` requests 480px: `min(620, max(160, 480))`.

Padding, borders, `box-sizing`, and min/max constraints can adjust the final outer dimensions, but these are the intrinsic width choices.
