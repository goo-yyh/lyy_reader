# Flexbox Interactions

Flexbox does not operate in isolation. Positioning, overflow, margins, and stacking each have specific interactions with a flex formatting context.

## Absolute and fixed children leave flex layout

An absolutely positioned direct child of a flex container is out of flow and does not participate as a flex item:

```html
<section class="page-row">
  <main>Main content</main>
  <button class="help-button" type="button">
    Help
  </button>
</section>
```

```css
.page-row {
  display: flex;
}

.page-row main {
  flex: 1;
}

.help-button {
  position: fixed;
  inset-inline-end: 1rem;
  inset-block-end: 1rem;
}
```

The `main` element is the only in-flow flex item. A `flex` declaration on `.help-button` would not affect its size or reserve a place in the row.

`position: fixed` normally uses the viewport as its containing block. Certain ancestors, including ones with transforms, can establish a different containing block, so a “fixed” control should be tested inside the real application shell.

An absolutely positioned badge often uses a positioned flex item as its containing block:

```css
.card {
  position: relative;
  display: flex;
  align-items: center;
}

.badge {
  position: absolute;
  inset-block-start: 0.5rem;
  inset-inline-end: 0.5rem;
}
```

`.card` remains a flex item in its own parent and a flex container for its in-flow children. `.badge` is positioned relative to `.card` and occupies no flex space. Reserve padding if the badge must not overlap content.

If an absolutely positioned flex-container child has all insets set to `auto`, Flexbox alignment can influence its static-position rectangle. This is a specialized fallback, not a substitute for explicit insets in production positioning.

The [Flexbox specification's absolutely positioned child section](https://www.w3.org/TR/css-flexbox-1/#abspos-items) defines this behavior.

## Relative positioning keeps the item in flow

`position: relative` does not remove a flex item:

```css
.status {
  position: relative;
  inset-block-start: 0.25rem;
}
```

Flexbox first lays out `.status` at its normal position. Positioned layout then paints it with the offset, while siblings continue to reserve space for the original position. Large relative offsets can therefore create visual overlap without changing the flex calculation.

## Sticky positioning remains in flow

A sticky element participates in flex layout and then sticks when its scrolling container crosses the specified inset:

```css
.article-layout {
  display: flex;
  align-items: stretch;
  gap: 2rem;
}

.table-of-contents {
  flex: 0 0 14rem;
  align-self: flex-start;
  position: sticky;
  top: 1rem;
}
```

The default cross-axis stretch can make a sidebar as tall as the article, leaving no room for it to travel. `align-self: flex-start` keeps its cross size content-based. An explicit `height: fit-content` can produce a similar result, but the alignment declaration directly states why the item should not stretch.

Sticky behavior is relative to the nearest ancestor with a scrolling mechanism, not always the viewport. Ancestor overflow, insufficient scroll range, and a missing inset such as `top` are common reasons a sticky item appears not to work.

## Flex-item margins do not collapse

Adjacent margins between flex items never collapse. A flex container's margins also do not collapse with the margins of its flex items:

```html
<section class="column">
  <p>First paragraph.</p>
  <p>Second paragraph.</p>
  <p>Third paragraph.</p>
</section>
```

```css
.column {
  display: flex;
  flex-direction: column;
}

.column p {
  margin-block: 1rem;
}
```

The vertical space between two paragraphs is `2rem`, not `1rem`, because both margins remain. Prefer `gap` on the container when the space represents a relationship between siblings:

```css
.column {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.column p {
  margin: 0;
}
```

Margins among descendants **inside** a flex item can still collapse if those descendants participate in an ordinary block formatting context. The no-collapse rule applies to the flex items themselves, not every descendant.

## z-index works on flex items without position

A flex item with a non-`auto` `z-index` participates in flex-item stacking and creates a stacking context even when its `position` is `static`:

```html
<section class="overlap">
  <div class="first"></div>
  <div class="second"></div>
</section>
```

```css
.overlap {
  display: flex;
}

.first,
.second {
  width: 6rem;
  height: 6rem;
}

.first {
  z-index: 2;
  background: slateblue;
}

.second {
  z-index: 1;
  margin-inline-start: -1.5rem;
  margin-block-start: 1.5rem;
  background: deeppink;
}
```

The first item paints above the second despite requiring no `position: relative`. A stacking context still confines descendant stacking; increasing a descendant's `z-index` cannot escape an ancestor stacking context and outrank unrelated contexts.

## Exercise: One column defines the height

Create two equal-width columns. The first column should determine the container's height. The second contains more content and must scroll inside that height.

```html
<section class="comparison">
  <article class="column summary">
    <h2>Summary</h2>
    <p>This column determines the section's height.</p>
    <p>Its content remains in normal flow.</p>
  </article>

  <div class="column scroll-shell">
    <div
      class="scroll-content"
      role="region"
      aria-label="Alphabet list"
      tabindex="0"
    >
      <ol>
        <li>Item A</li>
        <li>Item B</li>
        <li>Item C</li>
        <li>Item D</li>
        <li>Item E</li>
        <li>Item F</li>
        <li>Item G</li>
        <li>Item H</li>
        <li>Item I</li>
        <li>Item J</li>
      </ol>
    </div>
  </div>
</section>
```

```css
.comparison {
  display: flex;
  align-items: stretch;
  gap: 2rem;
  overflow: hidden;
  border: 3px solid hotpink;
}

.column {
  flex: 1 1 0;
  min-width: 0;
}

.summary {
  padding: 1rem;
}

.scroll-shell {
  position: relative;
}

.scroll-content {
  position: absolute;
  inset: 0;
  overflow: auto;
  padding: 1rem;
}
```

The absolutely positioned `.scroll-content` does not contribute to the section's intrinsic height. The in-flow summary therefore determines the line's cross size, and stretch gives `.scroll-shell` that same height. The positioned child fills the shell and scrolls internally.

This solution deliberately combines two layout modes: Flexbox establishes equal columns and cross size; positioned layout removes the long content from intrinsic height calculation; overflow supplies scrolling. Test keyboard access and visible focus on the scroll region, not only pointer-wheel behavior.
