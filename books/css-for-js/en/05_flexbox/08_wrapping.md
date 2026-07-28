# Wrapping

Flex items stay on one line by default because `flex-wrap` starts at `nowrap`. Items shrink when possible; otherwise they overflow. Setting `flex-wrap: wrap` allows the container to create additional flex lines.

```css
.cards {
  display: flex;
  flex-wrap: wrap;
}
```

`flex-flow` combines direction and wrapping:

```css
.cards {
  display: flex;
  flex-flow: row wrap;
}
```

## Items wrap; boxes do not split

Text in normal inline layout can fragment across several line boxes. A flex item is different: the entire item moves to another flex line. Its contents can still wrap internally according to their own layout rules, but Flexbox does not split one item between lines.

The browser uses each item's outer hypothetical main size to decide where line breaks occur. `flex-basis`, `width` or `height`, min/max constraints, margins, and gaps can therefore all affect the wrapping threshold.

```css
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.card {
  flex: 1 1 16rem;
}
```

Each card prefers a `16rem` base. If another card cannot fit on the current line, including the gap, it moves to the next line. Items then grow or shrink **within their own line**.

This line independence has an important consequence: the last line may contain fewer items, and those items can become wider than items above them when `flex-grow` is positive. Flexbox does not coordinate column tracks across lines. Use Grid when repeated columns must line up.

## Alignment across several lines

Three properties answer different questions:

- `justify-content` distributes items along the main axis **inside each line**;
- `align-items` aligns items along the cross axis **inside their line**;
- `align-content` distributes the flex lines along the container's cross axis.

`align-content` only has a visible effect when the container has multiple lines and extra cross-axis space:

```css
.gallery {
  min-height: 30rem;
  display: flex;
  flex-wrap: wrap;
  align-content: center;
  gap: 1rem;
}
```

On a single-line flex container, `align-content` has nothing to distribute. On a multi-line container whose cross size is determined exactly by its lines, there is no extra cross-axis space to distribute.

`wrap-reverse` swaps the cross-start and cross-end directions of the lines. It changes only visual layout, not document or keyboard order, so it should not be used to repair an incorrect source sequence.

The [MDN Flexbox fundamentals](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts#multi-line_flex_containers_with_flex-wrap) cover multi-line containers and the independence of each flex line.

## Exercise: Deconstructed pancake

Create cards that appear in one row when space permits, wrap automatically, and grow to fill each line. No media query is required for the change in column count.

```html
<main class="features">
  <article>
    <h2>Fast</h2>
    <p>Optimized for common tasks.</p>
  </article>
  <article>
    <h2>Clear</h2>
    <p>Every state has an explanation.</p>
  </article>
  <article>
    <h2>Flexible</h2>
    <p>Adapts to the available space.</p>
  </article>
</main>
```

```css
.features {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.features article {
  flex: 1 1 15rem;
}
```

This pattern is often called the [deconstructed pancake](https://web.dev/articles/one-line-layouts#02_the_deconstructed_pancake_flex_grow_shrink_basewidth): the basis defines a preferred minimum column size, wrapping chooses the number of columns, and growth fills each line.

Test at widths where two cards fit and one moves to the next line. Decide whether a full-width final card is desirable. If every row must preserve matching columns, switch the outer layout to Grid instead of trying to make independent flex lines behave like shared tracks.
