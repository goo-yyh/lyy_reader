# Overflow and Sticky Exercises

Each exercise includes a precise target and a complete solution. Work through the containing block, scroll container, and stacking context separately.

## 1. Sticky header with breathing room

Create a header that:

- remains in normal flow;
- sticks 12px below the document scrollport's top edge;
- paints above article content;
- leaves fragment-navigation targets visible below it.

```html
<header class="site-header">
  <a href="#main">Skip to article</a>
  <nav aria-label="Primary">
    <a href="/">Home</a>
    <a href="/archive">Archive</a>
  </nav>
</header>

<main id="main">
  <h1>Rendering notes</h1>
  <p>Long article content…</p>
</main>
```

<details>
<summary>Solution</summary>

```css
:root {
  --header-offset: 12px;
  --header-height: 4rem;
}

html {
  scroll-padding-top:
    calc(var(--header-offset) + var(--header-height));
}

.site-header {
  position: sticky;
  top: var(--header-offset);
  z-index: 10;
  min-height: var(--header-height);
  background: white;
  box-shadow: 0 2px 12px rgb(0 0 0 / 0.12);
}

#main {
  scroll-margin-top:
    calc(var(--header-offset) + var(--header-height));
}
```

The header remains in flow, so the page reserves its original space. The scroll spacing handles navigation separately from visual positioning.

</details>

## 2. Diagnose a sticky box that never travels

The pink marker has `position: sticky`, but it cannot follow the document scroll. Explain why and repair the structure so the entire header sticks.

```html
<style>
  .page-header {
    position: relative;
    height: 48px;
    background: silver;
  }

  .marker {
    position: sticky;
    top: 0;
    width: 48px;
    height: 48px;
    background: hotpink;
  }

  main {
    min-height: 150vh;
  }
</style>

<header class="page-header">
  <div class="marker"></div>
</header>
<main>Long content…</main>
```

<details>
<summary>Solution</summary>

The marker's containing block is the 48px-tall header. The marker is also 48px tall, so there is no travel distance within that containing block. Put sticky positioning on the region that should remain visible:

```css
.page-header {
  position: sticky;
  top: 0;
  z-index: 1;
  min-height: 48px;
  background: silver;
}

.marker {
  width: 48px;
  height: 48px;
  background: hotpink;
}
```

Moving only the marker outside the header would change the document semantics. Moving sticky behavior to the header preserves the intended region and gives it the document's scrolling context.

</details>

## 3. Preserve vertical decoration while clipping horizontally

The circles should be clipped at the component's inline edges but remain visible above and below it. The component contains no interactive content in the overflow.

This declaration does not work as intended:

```css
.banner {
  overflow-x: hidden;
  overflow-y: visible;
}
```

Explain the computed values and write a solution that does not create a scroll container.

<details>
<summary>Solution</summary>

Because `hidden` is a scrollable overflow value, `visible` on the other axis computes to `auto`. Use the two non-scrollable values instead:

```css
.banner {
  overflow-x: clip;
  overflow-y: visible;
}
```

If the component also needs an independent block formatting context, add it explicitly:

```css
.banner {
  display: flow-root;
  overflow-x: clip;
  overflow-y: visible;
}
```

`flow-root` supplies the formatting context; `clip` supplies non-scrollable cropping. They solve separate problems.

</details>

## 4. Repair a fixed button captured by a transform

The button is expected to stay in the viewport's bottom-right corner, but it moves with the scrolling panel:

```html
<style>
  .panel {
    transform: translateX(0);
    height: 200px;
    overflow: auto;
  }

  .help {
    position: fixed;
    right: 24px;
    bottom: 24px;
  }
</style>

<section class="panel">
  <div style="height: 600px"></div>
  <button class="help" type="button">Help</button>
</section>
```

Give two valid repairs and state when each is appropriate.

<details>
<summary>Solution</summary>

The transform makes `.panel` the fixed-position containing block.

Repair A: remove an unnecessary transform:

```css
.panel {
  height: 200px;
  overflow: auto;
}
```

Repair B: move the button's DOM node outside `.panel`:

```html
<section class="panel">
  <div style="height: 600px"></div>
</section>
<button class="help" type="button">Help</button>
```

Use repair A when the transform has no real purpose. Use repair B when the panel genuinely needs its transform and the button is semantically a page-level control. In React, a portal can perform the move only if its target is outside `.panel`.

</details>

## Review questions

For each solution, identify:

1. the box's containing block;
2. its nearest scroll container and scrollport;
3. whether it remains in flow;
4. whether it creates a stacking context;
5. whether clipped or focused content stays reachable.
