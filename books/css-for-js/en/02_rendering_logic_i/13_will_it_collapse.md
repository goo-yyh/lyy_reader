# Will It Collapse?

The best way to internalize margin collapse is to predict concrete results, then change one condition at a time.

For each case below, answer two questions:

1. Which margins join the collapsed set?
2. What is the realized gap, or where does the margin appear?

Assume horizontal, left-to-right writing unless a case says otherwise.

## Case 1: normal-flow siblings

```html
<style>
  .one {
    margin-block-end: 32px;
  }

  .two {
    margin-block-start: 20px;
  }
</style>

<div class="one">One</div>
<div class="two">Two</div>
```

## Case 2: the same margins in a flex column

```html
<style>
  .stack {
    display: flex;
    flex-direction: column;
  }

  .one {
    margin-block-end: 32px;
  }

  .two {
    margin-block-start: 20px;
  }
</style>

<div class="stack">
  <div class="one">One</div>
  <div class="two">Two</div>
</div>
```

## Case 3: the first child

```html
<style>
  .before {
    height: 10px;
    background: silver;
  }

  .card {
    background: lavender;
  }

  .card h2 {
    margin: 24px 0 0;
  }
</style>

<div class="before"></div>
<section class="card">
  <h2>Card title</h2>
</section>
```

Does the 24px belong visually inside the lavender background, or outside the card?

## Case 4: one pixel of padding

Use the previous markup, but add:

```css
.card {
  padding-block-start: 1px;
}
```

Where does the 24px heading margin appear now?

## Case 5: a formatting-context boundary

Return to Case 3 with no padding, and add:

```css
.card {
  display: flow-root;
}
```

How does this compare with Case 4?

## Case 6: an empty block

```html
<style>
  .before {
    margin-block-end: 30px;
  }

  .spacer {
    margin-block-start: 20px;
    margin-block-end: 40px;
  }

  .after {
    margin-block-start: 10px;
  }
</style>

<div class="before">Before</div>
<div class="spacer"></div>
<div class="after">After</div>
```

How much space separates the two text-bearing boxes?

## Case 7: positive and negative margins

```html
<style>
  .before {
    margin-block-end: 40px;
  }

  .spacer {
    margin-block-start: 10px;
    margin-block-end: -24px;
  }

  .after {
    margin-block-start: -12px;
  }
</style>

<div class="before">Before</div>
<div class="spacer"></div>
<div class="after">After</div>
```

What is the collapsed result?

## Case 8: vertical writing

```html
<style>
  .columns {
    writing-mode: vertical-rl;
  }

  .one {
    margin-block-end: 18px;
  }

  .two {
    margin-block-start: 30px;
  }
</style>

<div class="columns">
  <div class="one">第一列</div>
  <div class="two">第二列</div>
</div>
```

Which physical direction contains the gap, and how large is it?

## Solutions

### Case 1

The first box's 32px block-end margin collapses with the second box's 20px block-start margin. Both are positive, so the larger value wins. The gap is **32px**.

### Case 2

The boxes are flex items. Flex item margins do not collapse, so the values add. The gap is **52px**.

### Case 3

The section has no block-start border, padding, inline content, or new formatting context. Its first child's block-start margin collapses through it.

The 24px gap appears **outside** the lavender background, between `.before` and the card. The heading's declaration remains on the heading even though the shared margin is realized outside the parent.

### Case 4

The 1px padding separates the parent's block-start edge from the heading margin. The card begins immediately after `.before`, and the heading starts **25px inside** the lavender box: 1px of padding plus 24px of margin.

### Case 5

`display: flow-root` establishes a block formatting context, so the child margin cannot collapse with the parent. The card again starts immediately after `.before`, and the 24px margin appears inside it.

Unlike Case 4, no padding was added. The content offset is 24px rather than 25px. Use `flow-root` when the desired change is a formatting boundary, not extra box-model space.

### Case 6

The empty `.spacer` has no border, padding, content, height, or effective minimum height, so its start and end margins collapse with each other. They also join the adjoining margins from `.before` and `.after`.

The collapsed set is `30px`, `20px`, `40px`, and `10px`. All are positive, so the largest wins. The gap is **40px**.

### Case 7

The empty spacer again connects all four margins. The largest positive margin is 40px, and the most negative margin is -24px. The -12px margin does not also subtract; only the most negative member contributes.

The result is `40px + -24px`, or **16px**.

### Case 8

With `vertical-rl`, the block axis runs horizontally from right to left. The adjoining block margins therefore occupy a horizontal gap between the columns. They collapse to the larger value, **30px**.

### Verify deliberately

Copy one case into a small document and inspect its boxes. Then change only one variable:

- Add `padding-block-start: 1px`.
- Add `display: flow-root`.
- Change the parent to `display: flex`.
- Give the empty block `min-block-size: 1px`.
- Replace a positive margin with a negative one.

If the result differs from your prediction, identify which edge stopped adjoining before changing another variable. This builds a more reliable model than memorizing isolated screenshots.
