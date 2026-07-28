# Hello Flexbox

![Flexbox cover](../../images/05_flexbox_01_cover.png)

Flexbox is a CSS layout model for arranging a set of items along one primary direction. It is especially useful for toolbars, navigation, form rows, card internals, and other interfaces where items need to align, spread apart, grow, or shrink as a group.

## Flex containers and flex items

Setting `display: flex` establishes a flex formatting context for an element's **in-flow direct children**:

```html
<nav class="toolbar" aria-label="Account">
  <a href="/">Home</a>
  <a href="/orders">Orders</a>
  <button type="button">Sign out</button>
</nav>
```

```css
.toolbar {
  display: flex;
  align-items: center;
  gap: 1rem;
}
```

`.toolbar` is the **flex container** and its three direct children are **flex items**. Descendants inside those items continue to use their own layout rules unless another formatting context is established.

The container itself still participates in its parent's layout. `display: flex` creates a block-level flex container; `display: inline-flex` creates an inline-level flex container. The declaration changes how the container lays out its children, not how its parent lays out the container.

Absolutely positioned direct children are out of flow and do not participate in flex layout. Text directly inside a flex container is wrapped in an anonymous flex item, which is one reason explicit elements usually make the structure easier to control.

## One main axis

Every flex container has:

- a **main axis**, chosen with `flex-direction`;
- a **cross axis**, perpendicular to the main axis;
- main-start/main-end and cross-start/cross-end edges derived from the writing mode and direction.

Flexbox is called one-dimensional because its sizing and distribution algorithm works primarily along the main axis. `flex-wrap` can create several flex lines, but each line distributes its items independently. CSS Grid is generally a better fit when rows and columns must be coordinated as a two-dimensional system.

## Why Flexbox still matters

Flexbox and Grid overlap, but neither replaces the other:

- use Flexbox when content drives one primary row or column;
- use Grid when the design defines coordinated rows and columns;
- combine them when a page grid contains components whose internal layout is flexible.

The important question is not “Which layout system is newer?” It is “Which relationship does this container need to express?”

The [MDN Flexbox fundamentals](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts) provide a useful platform-level reference for the terminology used throughout this module.

## Quick check

Given a card list where the list uses `display: flex`, identify the flex container and its direct flex items. Then inspect one card's internal elements: they are not automatically flex items of the list. To arrange the card's own content with Flexbox, the card must establish its own flex formatting context.
