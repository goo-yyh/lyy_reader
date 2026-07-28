# Flexbox Review

Before combining Flexbox with other layout systems, consolidate the model developed so far.

![A row flex container with its main and cross axes](../../images/05_flexbox_11_01_flex_row.svg)

![A column flex container with its main and cross axes](../../images/05_flexbox_11_02_flex_column.svg)

## Property map

| Question | Container or item? | Primary tools |
| --- | --- | --- |
| Which direction is the main axis? | Container | `flex-direction` |
| May items create additional lines? | Container | `flex-wrap`, `flex-flow` |
| How is main-axis free space positioned? | Container | `justify-content` |
| How are items aligned inside a line? | Container and item | `align-items`, `align-self` |
| How are several lines distributed? | Container | `align-content` |
| What initial main size does an item use? | Item | `flex-basis`, relevant `width` or `height` |
| How does an item share positive or negative space? | Item | `flex-grow`, `flex-shrink` |
| What boundaries stop flexible sizing? | Item | `min-*`, `max-*`, automatic minimum size |
| What space belongs only between siblings? | Container | `gap` |
| What absorbs remaining space before justification? | Item | auto margins |

## A five-question debugging method

When a layout behaves unexpectedly, ask these questions in order:

1. **Which element is the flex container?** Only its in-flow direct children are flex items.
2. **Which axis is the main axis?** Translate `row` and `column` through the writing mode instead of assuming physical directions.
3. **What are the bases and free space?** Inspect computed `flex-basis`, grow and shrink factors, gaps, and container size.
4. **Which constraint froze the item?** Check min/max sizes, intrinsic media, long content, and `min-width: auto` or `min-height: auto`.
5. **Is the issue actually about multiple lines or visual order?** Each flex line is independent, and CSS reordering does not change document order.

This sequence usually reveals the cause faster than changing alignment values at random.

## Worked pattern 1: Toolbar groups

```css
.toolbar {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.toolbar-actions {
  margin-inline-start: auto;
  display: flex;
  gap: 0.5rem;
}
```

The container aligns all direct items; the auto margin separates a group; the nested flex container controls spacing inside that group.

## Worked pattern 2: Equal flexible cards

```css
.card-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.card {
  flex: 1 1 15rem;
  min-width: 0;
}
```

The basis establishes the wrapping threshold, growth fills each independent line, and the explicit zero minimum allows contents to shrink according to their own wrapping rules.

## Worked pattern 3: Scrollable content in a fixed panel

```css
.panel {
  block-size: 20rem;
  display: flex;
  flex-direction: column;
}

.panel-header {
  flex: none;
}

.panel-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
}
```

The header keeps its content-based size. The body receives the remaining block-axis space, and `min-height: 0` allows it to become shorter than its contents so scrolling can occur.

## Self-test

For each pattern, predict what changes when:

- `flex-direction` switches between `row` and `column`;
- the relevant zero minimum is removed;
- a child receives a long unbreakable identifier;
- wrapping creates a final line with one item;
- the document direction becomes right-to-left.

Write the prediction before testing. The goal is to explain the result from axes, bases, free space, and constraints.
