# Scroll Containers and Scrollports

A scroll container is not a “larger space hidden inside a smaller box.” It is a box with:

- a **scrollable overflow area** containing reachable overflow;
- a **scrollport**, the visual viewport through which that area is seen;
- a **scroll position** that determines which part is visible.

For an element scroll container, the scrollport normally coincides with its padding box.

```html
<style>
  .messages {
    max-height: 12rem;
    overflow: auto;
    padding: 12px;
    border: 2px solid;
  }
</style>

<section
  class="messages"
  tabindex="0"
  aria-label="Recent messages"
>
  <p>Message one…</p>
  <p>Message two…</p>
  <p>Message three…</p>
  <p>Message four…</p>
</section>
```

The constrained height creates the possibility of overflow. `overflow: auto` makes the box a scroll container; the scrollbar or touch gesture changes its scroll position.

Giving an important scroll region a name and keyboard-focus path makes it easier to operate without a pointer. Avoid adding many unnecessary focus stops.

## Scroll container, BFC, containing block, and clip are different

These concepts answer different questions:

| Concept | Question |
| --- | --- |
| Scroll container | Can clipped scrollable overflow be moved into view? |
| Scrollport | Through which rectangle is it viewed? |
| Block formatting context | Are block layout, floats, and margin interactions isolated? |
| Containing block | Which rectangle resolves a positioned box's size and insets? |
| Overflow clip edge | Where does overflow stop painting? |

`overflow: auto`, `scroll`, and `hidden` commonly create both a scroll container and an independent block formatting context on a block container. They do **not** automatically make that element the absolute-position containing block. Add `position: relative` only when that coordinate relationship is intended.

`overflow: clip` creates a clip but neither a scroll container nor a formatting context. Add `display: flow-root` when the formatting-context side effect is required.

## `hidden` can still scroll

```html
<style>
  .viewport {
    height: 80px;
    overflow: hidden;
    border: 2px solid;
  }

  .target {
    margin-block-start: 120px;
  }
</style>

<div class="viewport" id="viewport">
  <button class="target" type="button">Target</button>
</div>

<button id="reveal" type="button">Reveal target</button>

<script>
  const viewport = document.querySelector('#viewport');
  const reveal = document.querySelector('#reveal');

  reveal.addEventListener('click', () => {
    viewport.scrollTop = 120;
  });
</script>
```

There is no ordinary scrollbar, but setting `scrollTop` works. Focus navigation and `scrollIntoView()` can also move a hidden-overflow scroll container. It is therefore inaccurate to describe `hidden` as `scroll` with only a cosmetic difference: both create scroll containers, but their user scrolling mechanisms and specified behavior differ.

## `clip` cannot scroll

Changing the previous example to `overflow: clip` makes assignments to `scrollTop` ineffective. The box is not a scroll container, and clipped content cannot be revealed by scrolling.

This is useful for decorative cropping:

![Two decorative circles are cropped at the right edge](../../images/03_rendering_logic_ii_12_01_two_decorative_circles_are_cropped_at_the_right_edge_of_the_container.png)

```html
<style>
  .banner {
    overflow-x: clip;
    overflow-y: visible;
    position: relative;
    min-height: 8rem;
    background: mistyrose;
  }

  .circle {
    position: absolute;
    right: -3rem;
    width: 7rem;
    height: 7rem;
    border-radius: 50%;
    background: hotpink;
  }

  .circle.second {
    top: 5rem;
    right: -1rem;
  }
</style>

<section class="banner">
  <span class="circle" aria-hidden="true"></span>
  <span class="circle second" aria-hidden="true"></span>
  <h2>Decorative clipping</h2>
</section>
```

Because `clip` and `visible` are both non-scrollable values, this pair can clip one axis while allowing visible overflow on the other:

![Horizontal clipping with vertical overflow still visible](../../images/03_rendering_logic_ii_12_02_two_decorative_circles_are_cropped_at_the_right_edge_of_the_container.png)

Do not place controls or essential text in the clipped region. A focused descendant can remain invisible because no scroll position exists to reveal it.

## Why `hidden` plus `visible` does not split the axes

```css
.does-not-compute-as-written {
  overflow-x: hidden;
  overflow-y: visible;
}
```

Since `hidden` is a scrollable overflow value, the `visible` value on the other axis computes to `auto`. The element manages overflow on both axes and establishes a scroll container.

Likewise, pairing `clip` with `auto`, `scroll`, or `hidden` causes the `clip` side to compute to `hidden`. Check **computed** values, not only authored declarations.

## The nearest scrollport affects sticky positioning

A sticky box uses the nearest ancestor scroll container's scrollport as its sticky reference:

```html
<style>
  .table-wrap {
    max-height: 14rem;
    overflow: auto;
  }

  thead th {
    position: sticky;
    top: 0;
    background: white;
  }
</style>

<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Item</th><th>Status</th></tr>
    </thead>
    <tbody>
      <!-- rows -->
    </tbody>
  </table>
</div>
```

The header sticks inside `.table-wrap`, not to the document viewport. Even `overflow: hidden` can become that nearest scroll container, which is why an apparently harmless ancestor declaration can change sticky behavior. `overflow: clip` does not create this reference.

## Design checklist

- Constrain the relevant axis before expecting overflow to scroll.
- Keep scroll regions large enough to operate and expose keyboard access where needed.
- Prefer `auto` unless always reserving a scrolling mechanism is intentional.
- Use `hidden` only when programmatic or focus-driven scrolling remains acceptable.
- Use `clip` only when the clipped content is safely disposable.
- Keep “scroll container,” “scrollport,” “formatting context,” and “containing block” separate during debugging.

The formal definitions of [scrolling overflow and scrollports](https://www.w3.org/TR/css-overflow-3/#scrolling) are in CSS Overflow.
