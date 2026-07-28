# Flow Layout

A plain HTML document is already laid out. In the absence of floats, absolute positioning, or a flex/grid formatting context, boxes participate in **normal flow**.

Normal flow contains two closely related formatting systems:

- Block-level boxes are arranged one after another along the block axis.
- Inline-level boxes and text are arranged into line boxes along the inline axis and can wrap onto new lines.

The `display` property controls both an element's outer role among its siblings and the layout used for its children. The familiar single-keyword values are shorthand for two-part behavior:

- `display: block` means a block-level outer box whose contents use flow layout.
- `display: inline` means an inline-level outer box whose contents use flow layout.
- `display: inline-block` means an inline-level outer box that establishes a flow-root for its contents.

Modern multi-keyword syntax can spell these combinations explicitly, such as `display: inline flow-root` or `display: inline flex`.

## Block boxes take a new line

A normal block-level box starts on a new line. With an automatic inline size, it stretches to use the available space in its containing block:

```html
<style>
  h2 {
    border: 2px dotted;
  }
</style>

<h2>Hello World</h2>
<p>The paragraph starts on the next line.</p>
```

This does not mean that blocks have `width: 100%`. Their initial width is `auto`, and normal-flow block sizing accounts for margins, borders, and padding when fitting the available space.

A block can have a content-based width and still remain block-level:

```html
<style>
  h2 {
    width: fit-content;
    border: 2px dotted;
  }

  .swatch {
    width: 50px;
    height: 25px;
    background: tomato;
  }
</style>

<h2>Hello World</h2>
<div class="swatch"></div>
```

Even though the heading leaves inline space beside it, the swatch begins on the next line. `width` changes the box's size; the outer display type decides whether siblings can share the line.

## Non-replaced inline boxes follow text

Elements such as `<span>`, `<em>`, `<strong>`, and `<a>` are inline by default. A non-replaced inline box participates in a line of text:

```html
<p>
  Read the <strong>important words</strong> before continuing.
</p>
```

Several sizing rules differ from block layout:

- `width` and `height` do not apply to non-replaced inline boxes.
- Block-axis margins do not change line layout.
- Inline-axis margin, padding, and border create space within the line.
- Block-axis padding and border are painted, but they do not push neighboring lines apart and can overlap content above or below.

```css
strong {
  width: 12rem;          /* no effect */
  height: 4rem;          /* no effect */
  margin-block: 2rem;    /* no effect on line layout */
  padding-inline: 0.3em; /* affects inline spacing */
}
```

This behavior lets emphasis and links decorate a run of text without turning every phrase into a separate rectangular row.

## Replaced inline elements

Some elements display content whose internal rendering is replaced by an external object or built-in surface. Common examples include `<img>`, `<video>`, and `<canvas>`.

These elements are inline-level by default, but their natural dimensions and aspect ratios participate in sizing. `width` and `height` apply to them:

```html
<p>
  Product demo:
  <video controls width="320" poster="demo-poster.jpg">
    <source src="demo.webm" type="video/webm" />
    <source src="demo.mp4" type="video/mp4" />
    Your browser does not support embedded video.
  </video>
</p>
```

The `<video>` can sit within an inline formatting context while still having a 320px used width. It also participates in the line box, usually aligned to the text baseline.

## The gap below inline media

An inline image can leave a small strip of space below itself:

![Cat licking itself.](../../images/02_rendering_logic_i_08_01_cat_licking_itself.jpg)

This is not margin or padding. By default, an inline replaced element aligns its bottom edge with the text baseline. The line box reserves room below that baseline for letter descenders such as “g” and “p”.

Choose a fix based on the media's role:

```css
/* A standalone image should participate as a block. */
.hero-image {
  display: block;
  max-inline-size: 100%;
}

/* An icon inside text should remain inline and align deliberately. */
.inline-icon {
  vertical-align: middle;
}

/* Suitable only for a wrapper that will never contain text. */
.media-only {
  line-height: 0;
}
```

Setting media to `display: block` is the most direct choice for standalone illustrations. For icons embedded in text, keep them inline and choose an appropriate `vertical-align`.

## Whitespace between inline boxes

Whitespace in HTML becomes text. Newlines and indentation between inline elements normally collapse into a single word space:

```html
<img src="cat.jpg" width="100" alt="Cat resting" />
<img src="cat.jpg" width="100" alt="Cat resting" />
<img src="cat.jpg" width="100" alt="Cat resting" />
```

The visible gap is font-dependent; it is not a reliable layout measurement. Removing the source whitespace also removes the gap, but harms readability:

```html
<img src="cat.jpg" width="100" alt="Cat resting" /><img src="cat.jpg" width="100" alt="Cat resting" /><img src="cat.jpg" width="100" alt="Cat resting" />
```

For a collection of items, use a layout mode with explicit spacing:

```html
<style>
  .gallery {
    display: flex;
    gap: 8px;
  }
</style>

<div class="gallery">
  <img src="cat.jpg" width="100" alt="Cat resting" />
  <img src="cat.jpg" width="100" alt="Cat resting" />
  <img src="cat.jpg" width="100" alt="Cat resting" />
</div>
```

Whitespace-only text nodes do not become flex items, and `gap` gives the spacing a clear, controllable value.

## Inline content can fragment across lines

An inline element can wrap with its surrounding text:

```html
<style>
  strong {
    border: 2px solid;
  }
</style>

<p>
  This paragraph contains <strong>a long emphasized phrase that may wrap onto another line</strong>.
</p>
```

The browser creates multiple fragments of the same inline box, one on each occupied line.

![Developer tools highlighting the fragments of a wrapped inline box.](../../images/02_rendering_logic_i_08_03_screenshot_of_firefox_devtools_showing_a_highlighted_box_wrapping_around_a_line.png)

The element remains one DOM node even though its painted box is fragmented. This is one reason a single fixed `width` or `height` would not make sense for ordinary inline content.

## `inline-block` is atomic inline content

`inline-block` combines an inline outer role with a flow-root inner layout. It sits in a line like a word, but accepts box dimensions and block-axis spacing:

```html
<style>
  .warning-label {
    display: inline-block;
    width: 8rem;
    margin-block: 0.5rem;
    padding: 0.25rem 0.5rem;
    color: white;
    background: firebrick;
    text-align: center;
  }
</style>

<p>
  <strong class="warning-label">Warning</strong>
  Alpacas may bite.
</p>
```

The tradeoff is that an inline-block is an **atomic inline-level box**. The browser can move the whole box to a new line, but it cannot fragment the box itself across lines.

![Comparison showing how a long inline-block link creates an awkward line break.](../../images/02_rendering_logic_i_08_04_a_comparison_of_inline_block_and_inline_links_the_inline_block_causes_a_2_line_paragraph_to_split_awkwardly_across_3_lines.png)

This makes `inline-block` useful for short badges, pills, and controls, but risky for long links inside prose. Keep descriptive link text and let ordinary inline links wrap; do not shorten meaningful labels just to accommodate a visual effect.

For a broader reference, see [MDN's guide to block and inline layout in normal flow](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Display/Block_and_inline_layout).

## Practice

Predict the effect of each rule:

```css
.one {
  display: inline;
  width: 10rem;
  margin-block: 2rem;
}

.two {
  display: inline;
  width: 10rem;
}

.three {
  display: inline-block;
  width: 10rem;
  margin-block: 2rem;
}
```

Assume `.one` and `.three` are `<span>` elements, while `.two` is an `<img>`.

### Solution

- `.one` remains a non-replaced inline box. Its `width` does not apply, and its block-axis margins do not change the line layout.
- `.two` is a replaced inline element. Its 10rem width applies, and it remains aligned within a line unless another rule changes its outer display type.
- `.three` is an atomic inline-level box. Its width and all margins apply, but the box cannot split across two lines.
