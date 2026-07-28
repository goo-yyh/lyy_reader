# Shorthand Gotchas

The `flex` shorthand is concise, but it also resets values that are not written explicitly. Most surprises come from forgetting the basis or the automatic minimum size.

## flex: 1 does not preserve width as the basis

```css
.item {
  width: 12.5rem;
  flex: 1;
}
```

In browsers, `flex: 1` expands to `1 1 0%`. The flex algorithm therefore starts from a zero-percentage basis rather than using `12.5rem` as the flex base size.

It is too broad to say that `width` now has “no effect.” The width can still contribute to the automatic minimum-size calculation, and it remains available to other sizing rules. It simply is not the chosen flex basis.

If `12.5rem` is the intended starting point, say so:

```css
.item {
  flex: 1 1 12.5rem;
}
```

If the item should use its `width` or content as the starting point, use an auto basis:

```css
.item {
  width: 12.5rem;
  flex: 1 1 auto;
}
```

## Shorthands reset omitted longhands

Declaration order matters when shorthand and longhand properties are mixed:

```css
.item {
  flex-basis: 12.5rem;
  flex: 1;
}
```

The later shorthand resets `flex-basis` to `0%`. Reversing the declarations would make the later longhand win, but splitting one policy across declarations is harder to review. Prefer one complete shorthand:

```css
.item {
  flex: 1 1 12.5rem;
}
```

The same reset occurs with two-value syntax. `flex: 2 3` means grow factor `2`, shrink factor `3`, and an omitted basis that browsers set to `0%`; it does not preserve an earlier basis.

## Zero percent is not always zero length

In a row with a definite width, `0%` and `0` usually produce the same practical result. In a column whose height is indefinite, a percentage `flex-basis` cannot resolve against a definite main size and falls back to content sizing. An absolute zero remains zero.

Use `flex: 1 1 0` when the layout specifically requires a zero length in either axis.

## Debugging checklist

When a flex item has an unexpected size, inspect:

1. the computed `flex-grow`, `flex-shrink`, and `flex-basis`;
2. whether `width` or `height` is actually supplying an `auto` basis;
3. the item's `min-width` or `min-height`, especially an automatic content minimum;
4. intrinsic image sizes, aspect ratios, and unbreakable content;
5. sibling bases and constraints, because free space is resolved as a group;
6. whether a shorthand later reset an earlier longhand.

Flexbox is deterministic. DevTools becomes much more useful when these inputs are checked instead of treating the final width as an isolated declaration.
