# Animation Gotchas

Most animation bugs are state, geometry, or rendering-context bugs that become visible over time. Debug the static endpoints first, then inspect how the browser travels between them.

## Moving the trigger

If an element moves away while its own `:hover` selector is active, it can lose hover, return, regain hover, and flicker. Keep the trigger stationary and animate a child:

```css
.trigger {
  display: inline-block;
}

.trigger__surface {
  display: block;
  transition: transform 160ms ease-out;
}

.trigger:is(:hover, :focus-visible) .trigger__surface {
  transform: translateY(-0.25rem);
}
```

This also preserves a stable keyboard focus outline and pointer target.

## Overwriting transforms

`transform` is one property. Two rules do not merge their function lists:

```css
.card {
  transform: translateY(-0.5rem);
}

.card.is-selected {
  transform: scale(1.05);
}
```

The selected rule removes the translation. Combine all functions in one state, use individual `translate`, `rotate`, and `scale` properties, or split effects across wrappers.

Keyframe interpolation is also easiest when endpoints use compatible transform-function lists. If lists diverge, matrix conversion can produce a path or rotation different from the one implied by the source text.

## `display`, DOM removal, and first render

An element with `display: none` is not rendered, so ordinary transitions cannot show an exit after it is hidden. Removing a node immediately has the same result.

Options include:

- keep the node rendered until an exit effect settles, then remove it;
- use `opacity` and `visibility` with carefully matched timing;
- progressively enhance with `transition-behavior: allow-discrete` and `@starting-style`;
- use the Web Animations API and close or remove only after its effect settles.

`@starting-style` supplies a starting value for newly rendered elements, but target engines have adopted this behavior at different times. The final state must remain usable without it.

## Intrinsic sizes

Values such as `height: auto` and `width: max-content` depend on layout and cannot generally interpolate against a numeric length. Common strategies are:

- measure a concrete start and end size in JavaScript;
- animate a compatible grid track for a disclosure;
- animate a clipped visual wrapper while layout changes immediately;
- use a newer intrinsic-size feature only as progressive enhancement after verifying target browsers.

Every technique has tradeoffs for dynamic content, resize, writing mode, and nested focusable elements. Do not hide interactive descendants visually while leaving them reachable by keyboard.

## Positioned descendants

A transformed ancestor can establish the containing block for absolutely positioned and fixed descendants. A fixed child may become fixed to that ancestor rather than the viewport.

If an overlay must belong to the viewport or top layer, move it outside the transformed subtree or use a platform primitive such as `dialog` or popover where appropriate.

## Clipping and scrollbars

Transforms do not change normal flow, but transformed content can extend overflow bounds. An entrance that starts off-screen can create an unwanted scrollbar.

Apply clipping at a wrapper that does not break required 3D depth. Test both axes, zoom, right-to-left layout, and narrow viewports. Hiding all overflow on the animated element can clip shadows, focus outlines, or 3D content.

## Text and pixel rounding

Scaling or translating text can expose rasterization and subpixel rounding differences. The midpoint may look softer than the endpoint, especially with a large scale range.

Keep text near its natural size, favor modest transforms, and test real fonts across engines and device pixel ratios. Do not add `translateZ(0)` blindly; a new layer can change rendering without solving the root issue.

## Events and reduced motion

`transitionend` and `animationend` are observations, not guaranteed timers. Cancellation, removal, changed properties, or reduced-motion overrides can alter event delivery.

When application work must continue:

1. Commit semantic state immediately.
2. Observe actual `Animation.finished` promises when available.
3. Handle cancellation.
4. Provide a bounded fallback for cleanup, not for core correctness.

Never assume a global “tiny duration” reduced-motion rule will preserve event-driven logic.

## Browser differences

The specification defines animation types and rendering rules, but complex combinations can still expose engine differences. High-risk areas include:

- SVG reference boxes and transform origins;
- discrete transitions and first-render transitions;
- intrinsic-size interpolation;
- 3D flattening with clipping, filters, and opacity;
- text rasterization and backface edges.

Use progressive enhancement, feature detection, and visual tests. Avoid precise support percentages that become stale.

## Practice

Repair this flickering and fragile menu:

```css
.menu-button:hover {
  transform: translateY(-8px);
}

.menu {
  display: none;
  transition: all 300ms;
}

.menu-button:hover + .menu {
  display: block;
  height: auto;
}
```

The trigger must stay still, keyboard users must be able to open the menu, and the solution must not depend on animating `display` or `height: auto`.

## Solution

```html
<div class="menu-control" data-open="false">
  <button
    class="menu-control__button"
    type="button"
    aria-expanded="false"
    aria-controls="account-menu"
  >
    <span>Account</span>
  </button>
  <nav class="menu-control__panel" id="account-menu">
    <a href="/profile">Profile</a>
    <a href="/settings">Settings</a>
  </nav>
</div>
```

```css
.menu-control {
  position: relative;
  display: inline-block;
}

.menu-control__button > span {
  display: block;
  transition: transform 160ms ease-out;
}

.menu-control__button:is(:hover, :focus-visible) > span {
  transform: translateY(-0.15rem);
}

.menu-control__panel {
  position: absolute;
  inset: calc(100% + 0.4rem) 0 auto auto;
  display: grid;
  min-width: 10rem;
  padding: 0.5rem;
  border: 1px solid #c7d2df;
  border-radius: 0.5rem;
  background: white;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translateY(-0.35rem);
  transition:
    opacity 140ms ease-in,
    transform 140ms ease-in,
    visibility 0s 140ms;
}

.menu-control[data-open='true'] .menu-control__panel {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateY(0);
  transition:
    opacity 180ms ease-out,
    transform 180ms ease-out,
    visibility 0s;
}

@media (prefers-reduced-motion: reduce) {
  .menu-control__button > span,
  .menu-control__panel {
    transition: none;
    transform: none;
  }
}
```

```js
const menu = document.querySelector('.menu-control');
const menuButton = menu.querySelector('.menu-control__button');

menuButton.addEventListener('click', () => {
  const open = menu.dataset.open === 'true';
  const nextOpen = !open;

  menu.dataset.open = String(nextOpen);
  menuButton.setAttribute('aria-expanded', String(nextOpen));
});
```

Application code should also close the menu on Escape and outside interaction, then return focus according to the component's interaction contract.
