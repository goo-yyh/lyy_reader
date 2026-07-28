# Animation APIs and Ecosystem

Choose an animation tool from the control the interaction needs. A larger library is not automatically more capable for a simple state change, and pure CSS is not automatically simpler for a cancelable runtime sequence.

## CSS transitions

Use a transition when:

- a CSS property follows a state change;
- there are two primary endpoints;
- interruption and reversal should happen naturally;
- JavaScript does not need frame-by-frame control.

Transitions keep state in selectors and usually require the least coordination code.

## CSS keyframe animations

Use keyframes when:

- the effect has multiple stops;
- it repeats or alternates;
- it should start when an animation name applies;
- the sequence can remain declarative.

Keyframes are a poor place to store application state. The underlying class or attribute should still define the durable result.

## The Web Animations API

WAAPI exposes the browser animation model to JavaScript. `Element.animate()` accepts keyframes and timing options, returning an `Animation` that can be paused, reversed, canceled, or inspected:

```js
function animateSelection(indicator, fromX, toX) {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (reduceMotion) {
    indicator.style.transform = `translateX(${toX}px)`;
    return Promise.resolve();
  }

  const animation = indicator.animate(
    [
      { transform: `translateX(${fromX}px)` },
      { transform: `translateX(${toX}px)` },
    ],
    {
      duration: 220,
      easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    }
  );

  indicator.style.transform = `translateX(${toX}px)`;

  return animation.finished.catch(() => {});
}
```

The underlying style is updated immediately, so canceling or finishing the temporary effect cannot restore stale state. Treat the animation object as a resource and cancel it during cleanup.

CSS transitions and animations also appear through `element.getAnimations()`, allowing shared pause, inspection, and completion handling.

## View transitions

The View Transitions API can capture old and new rendered states and animate generated transition pseudo-elements. It is useful when DOM structure or route content changes but visual continuity should be preserved.

Always feature-detect and perform the update without animation as the fallback:

```js
function updateView(update) {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (reduceMotion || !document.startViewTransition) {
    update();
    return;
  }

  document.startViewTransition(update);
}
```

Same-document and cross-document capabilities, navigation integration, and advanced naming have arrived at different times across engines. Test the exact flow instead of assuming every form of view transition is available.

View transitions do not replace routing, focus management, scroll restoration, or reduced-motion design. They only animate visual snapshots around a state update.

## Scroll-driven animation

Scroll and view timelines let CSS progress follow a scroll container or an element's visibility. They can avoid per-scroll JavaScript, but scroll-linked travel can be uncomfortable and support for individual timeline features varies.

Use `@supports` for enhancement and remove non-essential movement in reduced-motion mode:

```css
@keyframes heading-reveal {
  from {
    opacity: 0;
    transform: translateY(0.5rem);
  }
}

@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .chapter-heading {
      animation: heading-reveal linear both;
      animation-timeline: view();
      animation-range: entry 10% cover 35%;
    }
  }
}
```

The content must already be readable when this entire rule is ignored.

## Motion and timeline libraries

A library can be valuable for:

- gesture tracking and interruption;
- spring or decay models;
- layout measurement and shared-element coordination;
- complex timelines;
- framework lifecycle integration;
- SVG path or canvas-specific work.

Evaluate concrete behavior rather than popularity:

- Can every effect be canceled and cleaned up?
- Does it respect reduced motion?
- Is server rendering deterministic?
- Does it preserve focus and semantic state?
- What code and runtime cost does the interaction add?
- Is there a static fallback?

Libraries change faster than web-platform primitives. Keep domain state independent so the animation layer can be replaced.

## A decision sequence

Start with the smallest model that fits:

1. Static CSS state.
2. CSS transition between two states.
3. CSS keyframes for a declarative sequence.
4. WAAPI for runtime timing and cancellation.
5. View or scroll timelines for their specific visual relationship.
6. A library when gestures, springs, layout coordination, or authoring scale justify it.

This is not a ranking. A single interface can use several layers as long as ownership remains clear.

## Practice

Choose a tool for each case and explain why:

1. A button changes color on focus.
2. A pending indicator repeats three visual stops.
3. A route change should preserve one product image between layouts.
4. A draggable sheet needs velocity and spring settling.
5. A cancelable sequence coordinates ten runtime-selected elements.

## Solution

1. A CSS transition: two selector-driven values and natural reversal.
2. CSS keyframes: a declarative repeating sequence.
3. A progressively enhanced view transition: it connects old and new rendered states, with an immediate navigation fallback.
4. A gesture/spring system, often supplied by a focused library: it needs continuous input, velocity, interruption, and physical settling.
5. WAAPI or a timeline library: runtime membership, cancellation, and grouped completion are central requirements.

In every case, semantic state and reduced-motion behavior remain independent of the chosen effect layer.
