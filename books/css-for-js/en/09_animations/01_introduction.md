# Motion on the Web

Animation is a change that unfolds over time. Used well, motion explains cause and effect: it shows where an element came from, confirms that an action happened, and preserves spatial relationships while the interface changes.

Motion is not automatically useful. An effect that delays a task, hides state, or makes the viewport move unexpectedly can make an interface harder to understand. Every animation should have a purpose and a readable final state.

## The three layers

Most interface animation combines three layers:

1. **State** describes what is true: a menu is open, a request is pending, or an item has moved.
2. **Visual change** maps that state to CSS properties.
3. **Timing** controls how the browser moves between values.

CSS transitions are ideal when a property should follow a state change. CSS keyframe animations describe a sequence with multiple stops or repetitions. JavaScript is useful when timing depends on runtime data, cancellation, or coordination across independent elements.

## A browser rendering model

A visual update can require some or all of these stages:

1. Recalculate styles.
2. Compute layout.
3. Paint pixels.
4. Composite painted layers.

Animating `transform` or `opacity` often avoids layout and paint after the element has been prepared for compositing, but this is an optimization opportunity rather than a guarantee. The browser decides how layers are created, and effects such as filters, clipping, large surfaces, or changing content can add work.

Performance therefore has two parts: choose properties that are inexpensive in the current design, and measure the real page on representative devices.

## Accessibility is part of the design

Some people request less non-essential motion through `prefers-reduced-motion`. A reduced-motion mode should preserve meaning while removing large movement, parallax, repeated pulsing, and other effects that may cause discomfort. It does not require removing every state change.

This module treats reduced motion as a first-class branch of each pattern, not as a patch added at the end.

## Reading path

The module progresses from transforms, transitions, and keyframes to state-driven animation, orchestration, 3D rendering, performance, and accessibility. Each example includes the state, styles, and control logic needed to understand the pattern independently.
