# Grid Recipes

The next lessons apply Grid to recurring layout problems. Each recipe is a reasoning pattern, not a magic snippet.

## Choose from the layout's constraint

| Constraint | Starting point |
| --- | --- |
| A middle item must be centered independently of unequal side content | Three tracks: `1fr auto 1fr` |
| A sidebar should remain visible while a long main column scrolls | Two-column grid plus `position: sticky` |
| Most article content has one measure, but selected media reaches wider | Named full/content lines |
| A wide child makes a flexible column overflow | `minmax(0, 1fr)`, `min-width: 0`, then local overflow |
| Nested cards must share tracks | `subgrid` on the required axis |
| Cards should add columns whenever enough room exists | `repeat(auto-fit, minmax(...))` |

## A shared diagnostic method

For every recipe:

1. Identify the axis or axes that need coordination.
2. Decide which element owns the shared tracks.
3. Separate fixed, intrinsic, and flexible constraints.
4. Keep ordinary content in auto-placement.
5. Position only the exceptions.
6. Test narrow widths, long content, zoom, and keyboard order.

## Prefer the smallest grid that expresses the relationship

Do not turn every component into a grid. Use Grid where multiple children need a shared two-dimensional relationship; keep normal flow for ordinary document content and Flexbox for a single distribution axis.

```html
<article class="card">
  <header class="card-header">
    <h2>Quarterly report</h2>
    <button>More</button>
  </header>
  <p>The body remains in normal flow.</p>
</article>

<style>
  .card-header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 1rem;
    align-items: start;
  }
</style>
```

Only the heading and action need a shared row. The card body does not need another layout system.

## Validate the failure cases

A recipe is incomplete until it answers:

- What happens when text is longer or translated?
- What happens at 200% zoom?
- Which element should scroll if content is genuinely wider?
- Does DOM order remain logical when the layout changes?
- Are the rows content-sized, or does the container have a definite height?
- Does an item need to shrink below its automatic minimum?

The following recipes make those decisions explicit.
