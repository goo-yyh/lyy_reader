# Print-style Layouts

Books and magazines use continuous text flow, narrow measures, indentation, drop caps, and controlled fragmentation. CSS provides dedicated tools for these patterns; Flexbox and Grid are not substitutes for every one of them.

![A two-page print-inspired layout](../../images/07_typography_and_media_04_01_screenshot_of_a_book_style_layout_with_2_columns_on_separate_bound_pages.png)

## Multi-column layout

Multi-column layout fragments one continuous flow into columns:

```css
.article {
  column-width: 18rem;
  column-count: 2;
  column-gap: 3rem;
  column-rule: 1px solid hsl(220deg 10% 75%);
}
```

`column-width` is a target rather than a guaranteed track width. The browser chooses how many columns fit, up to `column-count`, then distributes the available space. This makes the layout adapt without a breakpoint.

Content fills down one column and continues at the top of the next. A paragraph can therefore be split:

![A paragraph split between columns](../../images/07_typography_and_media_04_02_screenshot_of_the_text_above_with_squares_over_each_paragraph_showing_how_the_third_one_is_spread_across_multiple_columns.png)

Avoid a split when keeping a unit together matters:

```css
.article figure,
.article blockquote,
.article .note {
  break-inside: avoid;
}
```

![Paragraphs kept together where possible](../../images/07_typography_and_media_04_03_screenshot_of_the_text_above_with_squares_over_each_paragraph_three_in_the_first_column_two_in_the_second.png)

Fragmentation rules are requests, not absolute guarantees. If an item is taller than a column, the browser must still fragment or overflow it.

A heading can span every column:

```css
.article > h1 {
  column-span: all;
}
```

The default `column-fill: balance` tries to make the last set of columns similar in height. `column-fill: auto` fills columns sequentially when the multicol container has a definite height.

Multi-column layout works best for bounded, editorial content. Avoid forcing readers to scroll down and back up to follow tall on-screen columns. On narrow screens, let the target column width naturally reduce the layout to one column.

The complete formatting model is defined in [CSS Multi-column Layout](https://www.w3.org/TR/css-multicol-1/).

## Floats for text wrap

Floats should no longer build page-wide layouts, but they remain the correct tool when prose must wrap around an illustration:

```html
<article class="story">
  <figure class="story__figure">
    <div class="placeholder" role="img" aria-label="A cat looking out a window">
      Illustration
    </div>
    <figcaption>A quiet observer.</figcaption>
  </figure>

  <p>
    The floated figure occupies one side of the line box. Following inline
    content uses the remaining space, then returns to the full measure beneath
    the figure.
  </p>
  <p>
    The article establishes a new formatting context so that its background
    and border contain the float.
  </p>
</article>
```

```css
.story {
  display: flow-root;
}

.story__figure {
  float: inline-start;
  inline-size: min(40%, 12rem);
  margin: 0 1rem 0.75rem 0;
}

.placeholder {
  display: grid;
  min-block-size: 8rem;
  place-items: center;
  background: hsl(210deg 30% 90%);
}
```

`display: flow-root` contains the float without extra clearing markup. Use `float: inline-start` or `inline-end` when the layout should follow the writing direction.

For a non-rectangular wrap, a float can also use `shape-outside`. Keep a rectangular fallback because the shape affects line layout but does not itself draw or clip the element:

```css
.portrait {
  float: inline-start;
  inline-size: 12rem;
  aspect-ratio: 1;
  border-radius: 50%;
  shape-outside: circle(50%);
  margin-inline-end: 1.25rem;
}
```

## Paragraph indentation and drop caps

Printed prose commonly removes vertical gaps and indents every paragraph except the first paragraph in a section:

```css
.chapter p {
  margin-block: 0;
}

.chapter p + p {
  text-indent: 2em;
}
```

The adjacent-sibling selector avoids indenting the first paragraph after a heading. `text-indent` belongs to the first formatted line and follows the writing mode; it is clearer than adding margin to `::first-letter`.

A drop cap can use a float fallback:

```css
.chapter__lede::first-letter {
  float: inline-start;
  margin-inline-end: 0.12em;
  font-size: 3.8em;
  font-weight: 700;
  line-height: 0.8;
}

@supports (initial-letter: 3) {
  .chapter__lede::first-letter {
    float: none;
    margin-inline-end: 0.2em;
    font-size: inherit;
    line-height: inherit;
    initial-letter: 3;
  }
}
```

Treat a drop cap as decoration. The underlying character must remain ordinary text so that selection, copying, and screen readers preserve the sentence.

## Justification and hyphenation

Justified text aligns both edges by adjusting spacing. It needs enough line length and good hyphenation; otherwise it creates distracting rivers of whitespace:

```css
.book-copy {
  max-inline-size: 65ch;
  text-align: justify;
  text-align-last: start;
  hyphens: auto;
}
```

Set the document language for hyphenation. Prefer start-aligned text for narrow columns, interfaces, and content with many identifiers.

## Real printed pages

An on-screen book style is different from an actual print stylesheet. Printed pages use paged media and fragmentation:

```css
@page {
  size: A4;
  margin: 18mm;
}

@media print {
  nav,
  .toolbar,
  .no-print {
    display: none;
  }

  article {
    color: black;
    background: white;
  }

  h1,
  h2,
  h3 {
    break-after: avoid-page;
  }

  figure,
  table,
  pre {
    break-inside: avoid-page;
  }

  p {
    orphans: 3;
    widows: 3;
  }
}
```

`orphans` requests a minimum number of lines before a page break; `widows` requests a minimum after it. Print engines vary, so always inspect print preview and export a representative PDF.

## Practice: a two-page reading surface

Style this semantic markup as a two-column reading surface. Keep the heading across both columns, indent later paragraphs, and prevent the note from splitting:

```html
<article class="book">
  <h1>The Clockwork Garden</h1>
  <p class="lede">
    At dawn, every brass flower turned east and opened with a quiet click.
  </p>
  <p>
    Mara recorded each movement, looking for the one bloom that kept its own
    time.
  </p>
  <aside class="note">
    Field note: the smallest flower was seven minutes slow.
  </aside>
  <p>
    By evening she understood that the garden was not measuring the sun. It was
    counting down.
  </p>
</article>
```

One complete solution:

```css
.book {
  column-width: 18rem;
  column-count: 2;
  column-gap: 4rem;
  max-inline-size: 64rem;
  margin-inline: auto;
  padding: clamp(1.5rem, 5vw, 4rem);
  color: hsl(35deg 25% 18%);
  background: hsl(40deg 45% 94%);
}

.book > h1 {
  column-span: all;
  margin-block-start: 0;
  text-align: center;
}

.book p {
  margin-block: 0;
  line-height: 1.7;
}

.book p + p {
  text-indent: 2em;
}

.book .note {
  break-inside: avoid;
  margin-block: 1rem;
  padding: 0.75rem;
  border-inline-start: 0.25rem solid currentColor;
}
```

![Reference for a two-page reading surface](../../images/07_typography_and_media_04_04_screenshot_of_a_book_style_layout_with_2_columns_on_separate_bound_pages.png)
