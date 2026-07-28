# Groups and Gaps

Spacing a Flexbox interface involves two different relationships:

- **gaps** create a minimum separation between adjacent items or lines;
- **groups** describe which items should travel together and where remaining space belongs.

## Use gap for sibling spacing

`gap` adds space only between flex items and flex lines, never before the first item or after the last:

```css
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
```

This is usually clearer than adding a margin to every child and then cancelling the outer margins. It also continues to work when items wrap.

The two-value syntax is `row-gap` followed by `column-gap`:

```css
.actions {
  gap: 1rem 2rem;
}
```

In Flexbox, which value separates items and which separates flex lines depends on `flex-direction`. If both directions need the same spacing, one value avoids that mental translation.

`gap` is a minimum gutter. Margins on the items and distributed alignment such as `justify-content: space-between` can make the visible distance larger.

The [MDN `gap` reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap) documents how its two values map in row and column flex containers.

## Use auto margins to separate groups

An auto margin absorbs available space on its axis:

```html
<header class="toolbar">
  <a class="brand" href="/">Acme</a>
  <nav class="primary-links" aria-label="Primary">
    <a href="/products">Products</a>
    <a href="/pricing">Pricing</a>
  </nav>
  <div class="account-actions">
    <a href="/sign-in">Sign in</a>
    <a href="/register">Register</a>
  </div>
</header>
```

```css
.toolbar,
.primary-links,
.account-actions {
  display: flex;
  align-items: center;
}

.toolbar {
  gap: 1.5rem;
}

.primary-links,
.account-actions {
  gap: 0.75rem;
}

.account-actions {
  margin-inline-start: auto;
}
```

The account group moves to the logical end. Because `margin-inline-start` is logical, it adapts to right-to-left text.

Auto margins consume free space before `justify-content` runs. If an auto margin absorbs all positive free space, `justify-content` has no remainder to distribute.

## Nest containers when relationships differ

One flat flex container can apply one main-axis distribution to all direct items. Nested containers let the outer layout arrange groups while each group controls its own internal spacing.

The toolbar above has three direct groups: brand, primary links, and account actions. The two inner containers use `gap` for local spacing, while the outer container and auto margin establish the global relationship.

Nesting for a real semantic or layout relationship is not a hack. Avoid wrappers that exist only because a selector is inconvenient, but add a group when several items genuinely form one unit.

## Gap versus space-between

Use `gap` when the design asks for consistent adjacency. Use `justify-content: space-between` when the design asks the first and last items to touch the container edges and all leftover main-axis space to be distributed between items.

They can work together:

```css
.pagination {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}
```

Here `gap` prevents controls from touching, while `space-between` distributes any additional room. If the container is too narrow, the gap does not shrink below `1rem`; the items must shrink, wrap, or overflow according to other rules.

## Exercise

Build a responsive product toolbar with a filter group at the logical start and a sort group at the logical end. Each group should keep `0.5rem` between its controls, while at least `1.5rem` separates the groups. Let the toolbar wrap when necessary, and test whether the wrapped reading order still matches the HTML order.
