# The Rules of Margin Collapse

Margin collapse is not a general rule that “nearby margins merge”. It is a specific part of block layout. The reliable way to reason about it is to identify:

1. Which block-axis margin edges are adjoining
2. Whether the boxes participate in the same block formatting context
3. Whether a border, padding, line box, clearance, or definite size separates those edges

## Collapse follows the block axis

In the common `horizontal-tb` writing mode, block-axis margins are the physical top and bottom margins:

```html
<style>
  p {
    margin-block: 24px;
  }
</style>

<p>Paragraph one</p>
<p>Paragraph two</p>
```

The gap is 24px, because the first paragraph's block-end margin collapses with the second paragraph's block-start margin.

Inline-axis margins do not collapse. In horizontal writing, left and right margins therefore add normally.

The precise rule is about the block axis, not a permanently vertical direction. In `writing-mode: vertical-rl`, blocks progress horizontally from right to left, so the corresponding physical right/left block margins can collapse:

```html
<style>
  .vertical {
    writing-mode: vertical-rl;
  }

  .vertical p {
    margin-block: 24px;
  }
</style>

<div class="vertical">
  <p>第一段</p>
  <p>第二段</p>
</div>
```

Using logical properties keeps the rule aligned with the writing mode.

## Only block-layout participants collapse

Collapsing occurs between adjoining margins of in-flow block-level boxes in a block formatting context. Several categories are excluded:

- Margins of floated and absolutely positioned boxes do not collapse.
- Margins between flex items do not collapse.
- Margins between grid items do not collapse.
- Margins of inline-level and inline-block boxes do not collapse.

For example:

```html
<style>
  .stack {
    display: flex;
    flex-direction: column;
  }

  .stack > p {
    margin-block: 24px;
  }
</style>

<div class="stack">
  <p>Paragraph one</p>
  <p>Paragraph two</p>
</div>
```

The two flex items contribute 24px each, so the space between their border boxes is 48px.

A subtle distinction: a block-level flex or grid **container** still has an outer role in its parent's layout. Its own outer margin can collapse with a normal-flow block sibling. What flex/grid suppresses is collapsing between the container and its items, and between the items themselves.

## Case 1: adjacent siblings

The most common collapse occurs between an in-flow block's block-end margin and the next in-flow block sibling's block-start margin:

```css
.first {
  margin-block-end: 32px;
}

.second {
  margin-block-start: 20px;
}
```

If the edges are adjoining, the collapsed result is 32px.

“Adjacent” is about the generated boxes and formatting context, not merely two neighboring element nodes. Clearance used to move a later block past a float can prevent its block-start margin from collapsing with the preceding sibling. An intervening line box also separates margins. Conversely, an empty block between two siblings can have its own start and end margins collapse and join the same collapsed set.

Use semantic elements for content and CSS for spacing. A `<br>` represents a line break inside text; it is not a spacing component.

## Case 2: a parent and its first or last child

Nesting alone does not create a barrier. A parent's block-start margin can collapse with the block-start margin of its first in-flow block child when there is no block-start border, padding, inline content, or clearance between them:

```html
<style>
  .card {
    background: lavender;
  }

  .card h2 {
    margin-block-start: 32px;
  }
</style>

<section class="card">
  <h2>Card title</h2>
</section>
```

The heading margin can collapse through the section. Instead of creating purple background space above the heading, the collapsed margin appears outside the section and moves the section as a whole.

The same idea applies at block end. A parent's block-end margin can collapse with its last in-flow block child's block-end margin when:

- no block-end border or padding separates them
- the parent has an automatic height and no effective minimum height
- no other content or clearance separates the edges

This behavior does not mean that margin “belongs to siblings only” or that the declaration moves to the parent. The child's computed margin stays on the child; the layout algorithm places adjoining margin edges into one collapsed set.

### Barriers that stop parent–child collapse

Adding material between the edges prevents them from adjoining:

```css
.card {
  padding-block-start: 1px;
}
```

A block-start border works too:

```css
.card {
  border-block-start: 1px solid transparent;
}
```

Both techniques add real box-model material. Use them only if that padding or border belongs in the design.

Inline content before the first block child creates a line box and also separates the start margins. At block end, a definite `height` or non-zero `min-height` can leave content-box space between the child and parent edge, preventing the last-child collapse.

## Case 3: an empty block

An empty block's own block-start and block-end margins can collapse with each other when nothing separates them:

```html
<style>
  .spacer {
    margin-block-start: 20px;
    margin-block-end: 40px;
  }
</style>

<p>Before</p>
<div class="spacer"></div>
<p>After</p>
```

If `.spacer` has no border, padding, inline content, height, or effective minimum height, its two margins collapse. They can also join the adjoining paragraph margins, creating one multi-margin set.

An empty element used only for visual spacing is usually a design smell; place spacing rules on the actual layout relationship. Understanding this case is still important because an element can become empty conditionally.

## Block formatting contexts form a boundary

A box that establishes a new **block formatting context** prevents its margins from collapsing with its in-flow children.

The most explicit tool is `display: flow-root`:

```css
.card {
  display: flow-root;
}

.card h2 {
  margin-block-start: 32px;
}
```

The heading's margin now remains inside the card.

Several other features also establish a block formatting context, including floats, absolute positioning, inline-block, `contain: layout`, and a block with `overflow` set to a value such as `auto`, `scroll`, or `hidden`.

Do not use `overflow: hidden` solely as a margin-collapse fix unless clipping is also intended. It can hide focus rings, shadows, and other overflow. `overflow: clip` alone does not establish a block formatting context; combine it with `display: flow-root` if both clipping and a formatting boundary are required.

The [block formatting context guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Display/Block_formatting_context) lists the complete set of triggers and their other effects.

## More than two margins can join

Parent–child and sibling rules can combine:

```html
<style>
  header {
    margin-block-end: 10px;
  }

  header h1 {
    margin-block-end: 20px;
  }

  section {
    margin-block-start: 30px;
  }

  section p {
    margin-block-start: 40px;
  }
</style>

<header>
  <h1>My project</h1>
</header>
<section>
  <p>Hello world</p>
</section>
```

If no border, padding, content, or formatting-context boundary separates these edges, all four margins can belong to one collapsed set. With only positive values, the largest wins, so the realized gap is 40px—not 100px.

Zero is still a margin value and can participate in the set. This is why a first child's positive margin can appear outside a parent whose own margin is zero.

## Positive and negative values

For any collapsed set, calculate the result as:

```text
largest positive margin (or 0)
+ most negative margin (or 0)
```

Examples:

- `24px` and `40px` collapse to `40px`.
- `-12px` and `-30px` collapse to `-30px`.
- `40px` and `-12px` collapse to `28px`.
- `10px`, `50px`, `-20px`, and `-30px` collapse to `20px`.

Only the most positive and most negative values matter. The other margins remain members of the collapsed set, but they do not add to its used size.

```html
<style>
  header {
    margin-block-end: -20px;
  }

  header h1 {
    margin-block-end: 10px;
  }

  section {
    margin-block-start: -10px;
  }

  section p {
    margin-block-start: 30px;
  }
</style>

<header>
  <h1>My project</h1>
</header>
<section>
  <p>Hello world</p>
</section>
```

The largest positive value is 30px and the most negative is -20px, so the collapsed result is 10px.

## A debugging checklist

When a gap is surprising:

1. Confirm that the boxes are in normal block layout.
2. Translate physical sides into the current block and inline axes.
3. Identify every adjoining margin, including parent and empty-block margins.
4. Look for a separating border, padding, line box, clearance, height, or formatting context.
5. Reduce the collapsed set using the positive/negative formula.
6. Add `display: flow-root` temporarily to a suspected parent. If the result changes, parent–child collapse was involved.

Browser developer tools show each declared margin, not a simplified “collapsed margin” declaration. Use the box highlights together with this layout model.

For a compact normative-oriented summary, see [MDN's margin-collapsing guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Margin_collapsing).
