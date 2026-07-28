# Positioned Boxes and Overflow

Positioning and overflow are separate systems:

- the **containing block** supplies coordinates and size references;
- the **overflow value** supplies clipping and, sometimes, scrolling;
- the **stacking context** supplies painting order.

One element can participate in all three systems, but none of the terms can replace the others.

## An absolute child can enlarge a scroller

When a scroll container is also the absolute child's containing block, a child placed beyond its padding box can contribute to the scrollable overflow area:

```html
<style>
  .scroller {
    position: relative;
    width: 180px;
    height: 140px;
    overflow: auto;
    border: 3px solid;
  }

  .box {
    position: absolute;
    top: 180px;
    left: 24px;
    width: 120px;
    height: 80px;
    background: deeppink;
  }
</style>

<div class="scroller">
  <div class="box"></div>
</div>
```

Absolute positioning removes `.box` from normal-flow sizing, but it does not make the box invisible to overflow calculations. The scroller can expose it by changing its scroll position.

This does not mean every visual effect enlarges the scrollable area in every direction. Scroll origins, transforms, unreachable overflow, writing modes, and engine details matter. Measure `scrollWidth` and `scrollHeight` when a component relies on the exact scroll range.

## A containing-block exception to ancestor clipping

CSS has a long-standing rule for absolutely positioned descendants: an overflow-clipping ancestor **between the box and its containing block** does not necessarily clip that box. Consider:

```html
<style>
  .page {
    position: relative;
    padding: 32px;
  }

  .clipper {
    width: 160px;
    height: 120px;
    overflow: hidden;
    border: 3px solid;
  }

  .box {
    position: absolute;
    top: 24px;
    left: 140px;
    width: 100px;
    height: 80px;
    background: deeppink;
  }
</style>

<main class="page">
  <div class="clipper">
    <div class="box"></div>
  </div>
</main>
```

`.page`, not `.clipper`, is the absolute-position containing block. Under the CSS overflow rules, `.clipper` sits between the box and that containing block, so its overflow does not reliably provide the clipping boundary authors often expect.

Make `.clipper` the containing block when it should also own the crop:

```css
.clipper {
  position: relative;
  overflow: hidden;
}
```

Now the coordinate system and the clipping owner align.

This exception is useful for understanding old layout bugs, but it is a poor “pop-out tooltip” technique. Transforms, containment, nested scrollers, browser evolution, and collision handling make it fragile. Choose an explicit DOM architecture instead.

## Fixed descendants

A viewport-fixed box whose fixed-position containing block lies outside an ordinary clipping ancestor is similarly not controlled by that ancestor's local overflow:

```html
<style>
  .panel {
    width: 180px;
    height: 120px;
    overflow: hidden;
    border: 3px solid;
  }

  .fixed-note {
    position: fixed;
    top: 16px;
    right: 16px;
  }
</style>

<div class="panel">
  <button class="fixed-note" type="button">Viewport note</button>
</div>
```

However, adding a transform or layout/paint containment to `.panel` can make it the fixed-position containing block:

```css
.panel {
  transform: translateX(0);
  overflow: hidden;
}
```

The fixed child is now captured in the panel's coordinate and clipping environment. This is why “fixed always escapes overflow” is false.

## Portals change ancestry, not CSS rules

A React portal can help only by placing the rendered DOM node under a target outside the clipping ancestor:

```text
body
├── .panel (overflow: hidden)
│   └── React owner of tooltip
└── #overlay-root
    └── portaled tooltip
```

The tooltip is no longer a CSS descendant of `.panel`. If `#overlay-root` is inside `.panel`, or inside another clipped/low-stacking ancestor, the portal does not solve the problem.

Positioning an overlay relative to an anchor in another DOM subtree also requires geometry work. The implementation must account for:

- `getBoundingClientRect()` coordinates;
- viewport and nested-scroll movement;
- zoom and resize;
- collision with viewport edges;
- writing direction;
- focus and dismissal behavior.

Use a tested positioning library or CSS anchor positioning where supported and appropriate instead of assuming a fixed `top` and `left`.

## Top-layer elements have different clipping behavior

An open popover or modal dialog is promoted to the browser's top layer. Ordinary ancestor `overflow` and stacking contexts do not trap the top-layer entry:

```html
<div class="panel" style="overflow: hidden">
  <button popovertarget="details-popover">Details</button>
  <aside id="details-popover" popover>
    This content is in the top layer while open.
  </aside>
</div>
```

The element remains in the DOM where it was authored, but the browser paints it in the top layer. This is fundamentally different from a portal.

## A debugging matrix

When a positioned box is missing or causes surprising scrollbars, answer each question independently:

| Question | Inspect |
| --- | --- |
| Where are its insets measured? | Absolute/fixed containing block |
| Which ancestor clips it? | Computed `overflow`, containment, clip paths |
| Can clipped content be scrolled into view? | Scroll container and scrollport |
| Why is it behind another box? | Stacking-context tree |
| Did a framework move its DOM node? | Final rendered DOM and portal target |
| Is it in the browser top layer? | Open dialog/popover state and DevTools |

Do not add `z-index` to fix clipping, and do not add a portal to fix a containing-block mistake. Apply the tool that matches the failed system.

The legacy clipping exception is described in [CSS 2 overflow](https://www.w3.org/TR/CSS2/visufx.html#overflow-clipping), while current scrolling and clipping concepts are defined in [CSS Overflow](https://www.w3.org/TR/css-overflow-3/).
