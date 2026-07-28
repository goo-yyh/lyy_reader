# Block and Inline Directions

CSS has two flow-relative axes: **inline** and **block**. They come from the way text and paragraphs progress through a document.

![A sheet of paper showing several paragraphs and a heading.](../../images/02_rendering_logic_i_03_01_a_sheet_of_paper_showing_the_lyrics_to_the_fresh_prince_of_bel_air_written_across_several_paragraphs_with_the_title_will_s_story.png)

In horizontal English text, characters and words advance from left to right along a line. That is the **inline axis**. Lines and paragraphs then stack from top to bottom along the **block axis**.

![The same page annotated with its block and inline directions.](../../images/02_rendering_logic_i_03_02_the_same_page_as_earlier_but_with_animated_annotations_labels_show_the_block_direction_vertical_and_the_inline_direction_horizontal.png)

![Illustration of people waiting side by side in a line.](../../images/02_rendering_logic_i_03_17_illustration_of_people_waiting_in_line_as_if_at_a_bank_or_store.png)

It is tempting to memorize “inline means horizontal” and “block means vertical”, but that is only true for horizontal writing modes. The physical direction of each axis depends on `writing-mode` and `direction`:

- With `writing-mode: horizontal-tb` and left-to-right text, inline start is left and block start is top.
- With `writing-mode: horizontal-tb` and right-to-left text, inline start is right while block start remains top.
- With `writing-mode: vertical-rl`, the inline axis normally runs top to bottom and block lines progress from right to left.

The axes describe content flow, not a fixed pair of screen coordinates.

## Logical properties

Physical properties name a fixed side:

```css
.card {
  margin-top: 24px;
  padding-left: 16px;
  border-right: 1px solid;
  width: 40rem;
}
```

Logical properties describe the same box relative to its writing mode:

```css
.card {
  margin-block-start: 24px;
  padding-inline-start: 16px;
  border-inline-end: 1px solid;
  inline-size: 40rem;
}
```

The common mappings in horizontal left-to-right text are:

- `block-start` → top
- `block-end` → bottom
- `inline-start` → left
- `inline-end` → right
- `inline-size` → width
- `block-size` → height

Those mappings change when the writing mode or text direction changes. This is why logical properties are useful for multilingual interfaces and for components that may be displayed vertically.

Logical shorthands make symmetric spacing concise:

```css
.article {
  max-inline-size: 65ch;
  margin-inline: auto;
  padding-block: 2rem;
  padding-inline: 1.25rem;
}
```

`margin-inline` sets both inline sides, while `padding-block` sets both block sides. The same vocabulary is available for margin, padding, borders, sizing, positioning insets, and several corner properties.

Browser defaults often use logical declarations for exactly this reason. A paragraph's default spacing can be expressed without assuming which physical side is “below”:

```css
p {
  display: block;
  margin-block: 1em;
  margin-inline: 0;
}
```

Physical and logical declarations are not two independent sets of spacing. They map to the same used sides. If both target the same side, the cascade decides which declaration wins after the mapping is known:

```css
.example {
  margin-left: 8px;
  margin-inline-start: 16px;
}
```

In left-to-right horizontal text, both declarations target the left margin, so the later declaration wins. In right-to-left text, they target different sides. Mixing the two systems in one rule can therefore be hard to reason about; prefer one coordinate system for a component.

Logical properties are broadly supported in modern browsers. For the full property map, see [MDN's logical properties guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Logical_properties_and_values).

## Practice

Consider this reusable notice:

```css
.notice {
  border-inline-start: 4px solid rebeccapurple;
  padding-inline-start: 1rem;
  margin-block: 2rem;
}
```

Where will the border and spacing appear in these contexts?

1. Horizontal, left-to-right English
2. Horizontal, right-to-left Arabic
3. `writing-mode: vertical-rl`

### Solution

1. In left-to-right horizontal text, the border and padding are on the left. The margins are above and below.
2. In right-to-left horizontal text, the border and padding move to the right. The block margins remain above and below.
3. In `vertical-rl`, inline start is normally the top, so the border and padding move to the top. The block axis runs horizontally, so `margin-block` creates space on the left and right.

The rule expresses one semantic idea—emphasize the start of the reading line—without encoding a physical side.
