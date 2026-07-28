# Growing and Shrinking

Flexbox starts with an initial main size for every item, compares the total with the container, and then distributes positive or negative free space. A useful working model has four stages:

1. Determine each item's flex base size.
2. Calculate free space along the main axis.
3. Grow or shrink flexible items.
4. Clamp results with minimum and maximum size constraints.

The complete specification handles intrinsic sizes, aspect ratios, replaced elements, margins, and rounding, but this model explains most application layouts.

## The initial main size

`flex-basis` sets the initial main size used by the flex algorithm:

- in a row, the main size is usually the inline size;
- in a column, the main size is usually the block size;
- `flex-basis: auto` consults the relevant `width` or `height`; if that is also `auto`, content determines the base;
- a definite `flex-basis`, such as `12rem`, takes precedence over `width` or `height` for flex sizing on the main axis.

```css
.row {
  display: flex;
}

.item {
  width: 20rem;
  flex-basis: 12rem;
}
```

In this row, the flex base size is `12rem`. The `width` declaration is not deleted, however: it can still influence intrinsic sizing and the item's automatic minimum size. That is why “`flex-basis` is just another name for `width`” is an unsafe shortcut.

The specification also computes a **hypothetical main size** by clamping the flex base size with applicable min/max constraints. Items may freeze at those constraints while free space is resolved.

## Positive free space and flex-grow

If the container is larger than the sum of the items' outer flex base sizes, the difference is positive free space. Eligible items receive shares based on their `flex-grow` factors.

Suppose a `700px` row contains two items with `flex-basis: 200px`. There is `300px` of positive free space. With grow factors `1` and `2`:

- the first item receives `100px`;
- the second receives `200px`;
- their final main sizes are approximately `300px` and `400px`.

```css
.first {
  flex-grow: 1;
  flex-basis: 200px;
}

.second {
  flex-grow: 2;
  flex-basis: 200px;
}
```

Growth factors divide the **free space**, not necessarily the final item sizes. Final sizes follow the same ratio only when the bases and constraints make that happen, such as when all bases are zero.

`flex-grow` has no effect when there is no positive free space.

## Negative free space and flex-shrink

If the items' bases require more space than the container provides, the difference is negative free space. `flex-shrink` controls how that deficit is removed.

Shrink calculations use a **scaled shrink factor**: `flex-shrink × flex base size`. This prevents a small item and a large item with the same factor from losing the same absolute number of pixels.

For a `300px` container with `200px` and `400px` bases, both using `flex-shrink: 1`, the `300px` deficit is divided in a 1:2 ratio. Ignoring constraints, the items finish near `100px` and `200px`.

Minimum sizes can stop an item before that result. The browser freezes the constrained item and redistributes the remaining deficit among items that can still shrink.

## The automatic minimum size

In a flex row, a flex item's initial `min-width: auto` often gives it a content-based minimum. In a flex column, the corresponding issue is `min-height: auto`. A long unbreakable string, intrinsic image size, or nested layout can therefore stop shrinking even when `flex-shrink` is positive.

Use `min-width: 0` or `min-height: 0` when the design really allows the item to become smaller than that automatic minimum, then decide how the contents should wrap, clip, or scroll.

The [MDN guide to flex item ratios](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Controlling_flex_item_ratios) is a useful reference for bases, positive space, and negative space.

## Exercise 1: Prioritize main content

The sidebar may shrink from `14rem` to `10rem`; the main region should keep a `20rem` starting size and consume remaining space:

```html
<section class="layout">
  <nav class="sidebar" aria-label="Store">
    <h2>Navigation</h2>
    <a href="/">Home</a>
    <a href="/shop">Shop</a>
    <a href="/contact">Contact</a>
  </nav>
  <main class="content">
    <h1>Welcome to ThingStore</h1>
    <p>Please enjoy your time shopping.</p>
  </main>
</section>
```

```css
.layout {
  display: flex;
  gap: 1rem;
}

.sidebar {
  flex: 0 1 14rem;
  min-width: 10rem;
}

.content {
  flex: 1 0 20rem;
  min-width: 0;
}
```

`flex-shrink: 0` protects the main region's base while the sidebar can still yield space. Below the sum of the hard minimums, the layout needs another policy—wrapping, stacking at a breakpoint, or horizontal overflow. Flexbox cannot satisfy contradictory constraints.

## Exercise 2: Preserve an alert icon

The wide state has enough room:

![Alert with an unsquashed icon at a wide size](../../images/05_flexbox_04_01_flex_grow_shrink_ex2_wide.png)

Without a shrink policy, the icon can become oval:

![Alert whose icon has been squashed](../../images/05_flexbox_04_02_flex_grow_shrink_ex2_before.png)

The narrow state should preserve the circle and align it near the heading's top:

![Narrow alert with a circular, top-aligned icon](../../images/05_flexbox_04_03_flex_grow_shrink_ex2_narrow.png)

```jsx
import styled from 'styled-components';
import { Check } from 'react-feather';

function Alert({ children }) {
  return (
    <Wrapper>
      <IconWrapper aria-hidden="true">
        <Check />
      </IconWrapper>
      <Heading>{children}</Heading>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  border-radius: 0.25rem;
  box-shadow: 0 2px 20px hsl(0deg 0% 0% / 0.35);
`;

const IconWrapper = styled.div`
  flex: 0 0 2.5rem;
  align-self: flex-start;
  display: grid;
  place-content: center;
  height: 2.5rem;
  border-radius: 50%;
  background: forestgreen;
  color: white;
`;

const Heading = styled.h2`
  min-width: 0;
  margin: 0;
  font: inherit;
  font-weight: 700;
  overflow-wrap: anywhere;
`;

export default Alert;
```

`flex: 0 0 2.5rem` gives the icon a `2.5rem` base and prevents both growth and shrinkage. `align-self: flex-start` overrides the wrapper's centered cross-axis alignment.

An explicit `width` plus `min-width` can also preserve the circle. That expresses a minimum-size constraint; `flex-shrink: 0` expresses that this item must not surrender main-axis space. Both can be correct, but the flex declaration states the layout policy more directly.
