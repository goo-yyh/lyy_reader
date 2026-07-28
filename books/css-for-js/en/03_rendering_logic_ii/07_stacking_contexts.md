# Stacking Contexts

When boxes overlap, the browser follows a painting order. `z-index` participates in that order, but it does not compare every element on the page as one global number line.

The key abstraction is the **stacking context**: a group whose contents are painted together and then treated as one atomic item by its parent context.

## Default painting order

In a simple overlap with no explicit stack levels, tree order often decides which comparable box is painted later:

```html
<style>
  .box {
    position: relative;
    width: 80px;
    height: 80px;
    border: 3px solid;
    background: silver;
  }

  .second {
    margin-block-start: -40px;
    margin-inline-start: 40px;
    background: hotpink;
  }
</style>

<div class="box">A</div>
<div class="box second">B</div>
```

The second box is painted after the first and therefore covers it. This is only a useful shortcut when the boxes occupy the same painting category and stacking context. CSS painting order also distinguishes backgrounds, borders, in-flow content, floats, positioned descendants, and child stacking contexts.

A simplified back-to-front model inside one stacking context is:

1. the context's own background and border;
2. descendant stacking contexts with negative stack levels;
3. in-flow content and other non-positioned painting phases;
4. positioned descendants at `auto` or level `0`;
5. descendant stacking contexts with positive stack levels.

The full order contains more detail, especially for inline content and floats. When a shortcut contradicts the rendered result, inspect the actual stacking contexts rather than memorizing “later DOM always wins.”

## `z-index` is local

For positioned boxes, an integer `z-index` sets a stack level and creates a stacking context:

```html
<style>
  .first {
    position: relative;
    z-index: 2;
  }

  .second {
    position: relative;
    z-index: 1;
  }
</style>

<div class="first">Painted above level 1</div>
<div class="second">Painted at level 1</div>
```

Flex and Grid items can also use `z-index` without a non-static `position`.

`z-index: auto` and `z-index: 0` can look the same among siblings, but they are not equivalent:

```css
.does-not-isolate {
  position: relative;
  z-index: auto;
}

.creates-context {
  position: relative;
  z-index: 0;
}
```

For a relative or absolute box, `auto` normally leaves descendant stacking contexts participating in the current context. An integer—including `0`—creates a new atomic context. Fixed and sticky boxes create stacking contexts even when their `z-index` is `auto`.

## Why a huge number can still lose

```html
<style>
  header {
    position: relative;
    z-index: 2;
    min-height: 64px;
    background: peachpuff;
  }

  main {
    position: relative;
    z-index: 1;
  }

  .tooltip {
    position: absolute;
    z-index: 999999;
    top: -20px;
    left: 24px;
    padding: 8px;
    background: white;
    box-shadow: 0 4px 16px rgb(0 0 0 / 0.25);
  }
</style>

<header>Header at level 2</header>
<main>
  <span class="tooltip">Tooltip inside level 1</span>
  <p>Main content</p>
</main>
```

`.tooltip` can beat other descendants **inside** `main`, but the entire `main` context is compared with `header` at the parent level. Since level `1` is below level `2`, no descendant number can lift the tooltip above the header.

Think of nested folders:

```text
root stacking context
├── main context (z-index: 1)
│   └── tooltip context (z-index: 999999)
└── header context (z-index: 2)
```

The parent first orders the two folders. It never directly compares `999999` with `2`.

## Common ways to create a stacking context

The root element creates one. Other common triggers include:

- a positioned element with `z-index` other than `auto`;
- `position: fixed` or `position: sticky`;
- a Flex or Grid item with `z-index` other than `auto`;
- `opacity` less than `1`;
- `transform`, `scale`, `rotate`, or `translate` other than `none`;
- `filter`, `backdrop-filter`, `perspective`, `clip-path`, or `mask`;
- `mix-blend-mode` other than `normal`;
- `isolation: isolate`;
- layout or paint containment;
- a relevant `will-change` value;
- placement in the browser's **top layer**, such as an open modal dialog or popover.

Some of these declarations also create containing blocks or formatting contexts; those are separate effects.

## Negative stack levels

Negative integers are valid:

```css
.decoration {
  position: absolute;
  z-index: -1;
}
```

They are not a reliable synonym for “behind the parent.” A negative child context is painted after its stacking context's own background and border, and it cannot escape that context. If there is no deliberate local context, it may end up behind unrelated ancestors or the page background.

For a local decoration, establish the boundary explicitly:

```css
.card {
  position: relative;
  isolation: isolate;
}

.card::before {
  content: "";
  position: absolute;
  inset: 8px;
  z-index: -1;
  background: lavender;
}
```

## Debugging procedure

When `z-index` appears ineffective:

1. Confirm that the property applies: is the element positioned, or is it a Flex/Grid item?
2. Find the element's stacking context and the context of the element covering it.
3. Identify which declaration created each context.
4. Compare the **sibling contexts** at their nearest common parent.
5. Remove accidental triggers such as identity transforms or fractional opacity.
6. Use DevTools' Layers or stacking-context view when available.

Do not fix a local misunderstanding by repeatedly increasing a global number. First decide which groups should be allowed to compete.

The normative painting order is detailed in [CSS 2 Appendix E](https://www.w3.org/TR/CSS2/zindex.html), with positioned-box updates in [CSS Positioned Layout](https://www.w3.org/TR/css-position-3/#painting-order).
