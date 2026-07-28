# Margin

Margin is the space outside an element's border. It separates a box from its surroundings, and the element's background does not paint into it.

Margin uses the same one-to-four-value shorthand pattern as padding:

```css
.even {
  margin: 20px;
}

.vertical-and-horizontal {
  margin: 20px 12px;
}

.four-sides {
  margin: 8px 16px 24px 32px;
}
```

Physical and logical longhands are both available:

```css
.physical {
  margin-top: 10px;
  margin-right: 20px;
  margin-bottom: 30px;
  margin-left: 40px;
}

.logical {
  margin-block-start: 10px;
  margin-inline-end: 20px;
  margin-block-end: 30px;
  margin-inline-start: 40px;
}
```

Unlike padding, margin accepts negative values and the `auto` keyword. Percentage margins, like percentage padding, are resolved from the containing block's inline size.

## Negative margins

A positive margin asks for more separation. A negative margin reduces separation and can make boxes overlap.

Consider a box with a negative block-start margin:

```html
<style>
  .notice {
    margin-block-start: -24px;
    border: 2px solid deeppink;
  }
</style>

<main>
  <p>Content before the notice.</p>
  <aside class="notice">Important notice</aside>
  <p>Content after the notice.</p>
</main>
```

The notice moves toward the preceding content. Because it still participates in normal flow, the following paragraph is laid out after the notice's new margin-box position.

A negative block-end margin has a different emphasis:

```css
.notice {
  margin-block-end: -24px;
}
```

The notice itself begins in its ordinary position, but it requests less space after itself, so the following content moves closer and may overlap it.

This is different from a transform:

```css
.notice {
  transform: translateY(-24px);
}
```

A transform moves the painted result after layout. The notice's original layout space remains, and following content does not move to fill it. Negative margin participates in layout; transform does not change normal-flow geometry.

Negative margins are useful for intentional overlap and edge alignment, but they can also hide a spacing bug. Prefer fixing the source of an unwanted gap when you control it.

## Auto margins

In normal block layout, an `auto` inline-axis margin absorbs available free space. Two opposing auto margins divide that space equally:

```html
<style>
  .content {
    inline-size: min(40rem, 90%);
    margin-inline: auto;
    border: 2px solid;
  }
</style>

<main>
  <section class="content">
    Centered content
  </section>
</main>
```

The section is narrower than its containing block, so free inline space remains. `margin-inline-start: auto` and `margin-inline-end: auto` each receive half, centering the section.

The free-space requirement matters. A normal block with `inline-size: auto` already stretches to use the available inline space. In that case, auto inline margins usually resolve to zero because there is nothing left to distribute.

In normal block flow, `auto` margins on the block axis resolve to zero. Flex and grid layout assign different powers to auto margins, so always interpret `auto` in the current layout context.

Auto margins are still useful alongside Flexbox and Grid. They center a single normal-flow block without changing how all of its siblings are laid out.

## Margin collapse

Block-axis margins in block layout can sometimes **collapse**: adjacent margin areas overlap instead of adding together.

```css
.first {
  margin-block-end: 32px;
}

.second {
  margin-block-start: 20px;
}
```

Under the usual collapsing conditions, the gap is 32px, not 52px. Flex and grid item margins do not collapse, and neither do inline-axis margins. The following articles develop the complete rules.

## Practice

A 600px-wide container holds this card:

```css
.shell {
  inline-size: 600px;
}

.card {
  box-sizing: content-box;
  inline-size: 400px;
  padding-inline: 16px;
  border-inline: 4px solid;
  margin-inline: auto;
}
```

How large is each auto margin? What changes if `.card` uses `border-box`?

### Solution

With `content-box`, the card's border-box width is:

```text
400px content + 32px padding + 8px border = 440px
```

The container has 160px left, so each auto margin becomes 80px.

With `border-box`, the declared 400px already includes padding and border. The container has 200px left, so each auto margin becomes 100px.
