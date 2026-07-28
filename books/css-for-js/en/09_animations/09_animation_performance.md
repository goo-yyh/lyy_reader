# Animation Performance

Smoothness is an outcome of the whole page, not a property of one CSS declaration. The same animation can be inexpensive on a small isolated element and costly on a large surface with filters, shadows, text, and many descendants.

## The rendering pipeline

A frame can involve four broad kinds of work:

1. **Style** resolves selectors, inheritance, custom properties, and computed values.
2. **Layout** calculates geometry and positions.
3. **Paint** records and rasterizes pixels such as text, borders, backgrounds, and shadows.
4. **Composite** positions already-painted layers and blends them into the final image.

Changing width, grid tracks, font metrics, or document position can require layout. Changing backgrounds, borders, or complex shadows can require paint. `transform` and `opacity` are often compositing candidates, so they are strong defaults for motion, but no property guarantees its own layer or a fixed cost.

## Why transform and opacity help

A compositor can move or blend an existing surface without repainting its contents:

```css
.drawer {
  opacity: 0;
  transform: translateX(1rem);
  transition:
    opacity 180ms ease-out,
    transform 180ms ease-out;
}

.drawer[data-open='true'] {
  opacity: 1;
  transform: translateX(0);
}
```

This does not mean “the GPU makes it free.” Large layers consume memory and must be uploaded, rasterized, and blended. Filters, masks, clipping, changing descendants, or an oversized off-screen surface can erase the expected benefit.

## Layer promotion and `will-change`

`will-change` is a hint that an element is likely to change:

```css
.drawer[data-preparing='true'] {
  will-change: transform, opacity;
}
```

Do not apply it globally or leave it on every animated element. Too many promoted surfaces increase memory pressure and composition work. Add it shortly before a measured animation when it fixes a real problem, then remove it after the interaction settles.

`translateZ(0)` has historically been used as a promotion hint, but it changes transform and 3D rendering behavior. Prefer an explicit, temporary `will-change` and verify the browser's actual layer decision.

## Main-thread work still matters

Even a compositor-friendly effect can stutter when JavaScript blocks input and rendering, or when every frame also triggers layout elsewhere. Avoid long synchronous tasks during direct manipulation. Batch DOM reads before writes, and use `requestAnimationFrame` for visual updates that must be driven by JavaScript.

Do not replace a declarative animation with a per-frame timer unless runtime control requires it. Timers are not synchronized to rendering, while CSS animations, transitions, and the Web Animations API use the browser's animation timeline.

## Measure the real interaction

Use browser performance tools to answer specific questions:

- Are long tasks blocking the main thread?
- Does each frame run layout or paint?
- Which regions repaint?
- Did the browser create a large number of layers?
- Is the animation slow only while images, fonts, or data arrive?

Record both the first run and repeated runs. Test representative content sizes, zoom levels, device pixel ratios, and lower-powered devices. Browser engines make different layer and rasterization choices, so do not infer production behavior from one desktop.

Performance and accessibility overlap. Removing non-essential motion in the reduced-motion branch also reduces work, but that branch exists for user comfort, not as a substitute for optimizing the default experience.

## Practice

A notification enters from the right. The first draft animates `right` and a large `box-shadow` on every frame. Rewrite it so layout position and shadow remain stable while movement uses transform and opacity.

## Solution

```css
.notification-slot {
  position: fixed;
  inset: 1rem 1rem auto auto;
  border-radius: 0.75rem;
  box-shadow: 0 0.5rem 1rem rgb(0 0 0 / 0.18);
}

.notification {
  max-width: 24rem;
  padding: 1rem;
  border-radius: 0.75rem;
  background: white;
  opacity: 0;
  transform: translateX(1rem);
  transition:
    opacity 180ms ease-out,
    transform 220ms ease-out;
}

.notification[data-state='open'] {
  opacity: 1;
  transform: translateX(0);
}

@media (prefers-reduced-motion: reduce) {
  .notification {
    transition-duration: 0.01ms;
    transform: none;
  }
}
```

The stationary wrapper owns placement and the shadow. The child animates only transform and opacity. This is a good hypothesis, not proof; profile the actual notification with its real content.
