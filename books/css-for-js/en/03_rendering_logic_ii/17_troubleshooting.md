# Positioned Layout Troubleshooting

Positioning bugs become manageable when each mechanism is checked separately. Start from the rendered DOM and computed styles, then identify:

1. normal-flow participation;
2. the relevant containing block;
3. the nearest scroll container and scrollport;
4. the stacking-context tree;
5. every clipping boundary;
6. whether the element was portaled or promoted to the top layer.

## Sticky does not stick

### No inset on the scrolling axis

```css
.header {
  position: sticky;
  top: 0;
}
```

Without a non-`auto` inset on an axis, sticky behaves like relative positioning on that axis.

### An unexpected ancestor is the scroll container

`overflow: auto`, `scroll`, or `hidden` can create the nearest scroll container. The sticky box then references that ancestor's scrollport rather than the document:

```js
function findScrollAncestors(element) {
  const matches = [];
  let ancestor = element?.parentElement;

  while (ancestor) {
    const style = getComputedStyle(ancestor);
    const values = [style.overflowX, style.overflowY];
    const scrollable = values.some((value) =>
      ['auto', 'scroll', 'hidden'].includes(value)
    );

    if (scrollable) {
      matches.push({
        element: ancestor,
        overflowX: style.overflowX,
        overflowY: style.overflowY,
        clientHeight: ancestor.clientHeight,
        scrollHeight: ancestor.scrollHeight,
      });
    }

    ancestor = ancestor.parentElement;
  }

  return matches;
}

const sticky = document.querySelector('.header');
console.table(findScrollAncestors(sticky));
```

The first match is the nearest scroll container. It may not have visible scrollbars or actual overflow. If an ancestor uses `hidden` only for decorative cropping, `clip` may be a better value—but only if no interactive content depends on programmatic scrolling.

### No travel distance

A sticky box remains constrained by its containing block. If the parent is no taller than the sticky box, it has nowhere to travel. Put sticky positioning on the region that should remain visible, or restructure the section.

### Flexbox or Grid stretch

Cross-axis stretching can make a sticky sidebar as tall as its container:

```css
.layout {
  display: flex;
  align-items: flex-start;
}

.sidebar {
  position: sticky;
  top: 16px;
  align-self: flex-start;
}
```

Inspect used sizes rather than adding more inset declarations.

### Covered by another layer

Sticky boxes create stacking contexts. If the header moves correctly but disappears under content, compare its context with the covering context:

```css
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: white;
}
```

An opaque background prevents scrolling text from showing through; `z-index` only helps when the relevant contexts are comparable.

## Fixed behaves like absolute

Inspect ancestors for transforms, individual transform properties, perspective, filters, containment, `content-visibility`, and relevant `will-change` values. Any qualifying ancestor can establish the fixed-position containing block.

Temporarily disable the suspect declaration. If the box becomes viewport-fixed, either remove the unnecessary trigger or move the fixed element's DOM node outside that ancestor. A portal helps only when its target is outside.

See [Fixed Positioning](./10_fixed_positioning.md) for a diagnostic helper and the full reasoning model.

## A huge `z-index` still loses

The element is usually trapped inside a lower parent stacking context:

```text
root
├── content context (z-index: 1)
│   └── tooltip (z-index: 999999)
└── header context (z-index: 2)
```

Compare `content` with `header`, not `tooltip` with `header`. Fix the context boundary, DOM placement, or component architecture. Do not keep increasing the descendant number.

Also check whether `z-index` applies. It applies to positioned boxes and Flex/Grid items, but not to an ordinary static block outside those cases.

## Overflow is clipped unexpectedly

Check computed `overflow-x` and `overflow-y`; axis coupling can turn authored `visible` into `auto` or `clip` into `hidden`.

Then identify whether the box's containing block lies inside or outside the clipping ancestor. Absolutely positioned descendants have a legacy clipping exception when a clipping ancestor lies between the box and its containing block. Do not depend on that exception for production overlays.

Finally, inspect:

- `contain: paint`;
- `clip-path` and masks;
- transforms that create new containing blocks;
- a top-layer state;
- the final portal target.

`z-index` cannot undo clipping.

## Unwanted horizontal document scrolling

First locate the element whose rectangle or scrollable overflow exceeds the viewport. Common causes are:

- `width: 100vw`;
- fixed pixel widths;
- unbreakable content;
- media without `max-width: 100%`;
- Flex/Grid automatic minimum sizes;
- negative margins;
- translated decoration.

Fix the source. Applying `overflow-x: hidden` to `html` or `body` can clip focus indicators, alter sticky behavior, and conceal necessary content.

## Portal content is still trapped

Inspect the physical DOM, not the component source. A portal target inside the clipped or low-stacking ancestor leaves the portaled content trapped. A target outside one problematic ancestor may still be inside another.

Also remember that portals do not create top-layer entries. If the UI matches native dialog or popover behavior, use that primitive instead.

## A modal or popover is behind ordinary content

Confirm how it was opened:

- `<dialog open>` displays a non-modal dialog in normal document stacking.
- `dialog.show()` also opens a non-modal dialog.
- `dialog.showModal()` promotes it to the top layer and makes the rest of the document inert.
- `showPopover()` or a `popovertarget` control promotes a popover to the top layer while open.

Adding `z-index` cannot turn a normal element into a top-layer element.

## A disciplined test loop

1. Reduce the case without changing the DOM relationship that triggers the bug.
2. Record computed `position`, insets, overflow values, transform, containment, and `z-index`.
3. Draw the containing-block, scroll-container, and stacking-context trees separately.
4. Toggle one suspected declaration at a time.
5. Test scrolling, keyboard focus, zoom, and long content—not only a static screenshot.
6. Verify in every supported engine when relying on a specification edge case.

The goal is to identify which algorithm produced the result, then change the smallest relevant boundary.
