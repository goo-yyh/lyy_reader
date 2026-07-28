# CSS Keyframe Animations

Transitions connect two computed states. A keyframe animation can describe several stops, repeat, reverse, pause, and start without a preceding style change.

```css
@keyframes rise-and-settle {
  from {
    opacity: 0;
    transform: translateY(0.75rem);
  }
  70% {
    opacity: 1;
    transform: translateY(-0.1rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.notice {
  animation: rise-and-settle 320ms ease-out;
}
```

`from` and `to` are aliases for `0%` and `100%`.

## Keyframe assembly

Each animated property is assembled independently. If a property is missing at an offset, the browser interpolates through that point using the nearest values that define it. Missing endpoints use the underlying computed value:

```css
@keyframes highlight {
  50% {
    background-color: gold;
    transform: scale(1.04);
  }
}
```

This animation starts and ends at the element's underlying background and transform. Explicit endpoints are easier to reason about when those underlying styles can change.

Multiple keyframe blocks at the same offset participate in the cascade instead of creating separate moments:

```css
@keyframes pulse {
  50% { opacity: 0.6; }
  50% { transform: scale(1.08); }
}
```

## Timing between stops

`animation-timing-function` on the animated element applies across each keyframe interval. A timing function declared inside a keyframe controls the segment that begins at that keyframe:

```css
@keyframes bounce-once {
  0% {
    transform: translateY(0);
    animation-timing-function: ease-out;
  }
  45% {
    transform: translateY(-1rem);
    animation-timing-function: ease-in;
  }
  100% {
    transform: translateY(0);
  }
}
```

The easing on the final keyframe has no following segment to affect.

## Iteration and direction

The longhands expose the animation timeline:

```css
@keyframes orbit {
  to {
    transform: rotate(1turn);
  }
}

.loader {
  animation-name: orbit;
  animation-duration: 900ms;
  animation-timing-function: linear;
  animation-delay: 0ms;
  animation-iteration-count: infinite;
  animation-direction: normal;
  animation-fill-mode: none;
  animation-play-state: running;
}
```

`animation-direction` can be `normal`, `reverse`, `alternate`, or `alternate-reverse`. Alternating direction avoids a jump when the end state should flow back to the start. A fractional iteration count is valid and can end partway through the final cycle.

A negative delay starts the animation as though part of its timeline has already elapsed. This is useful for distributing identical loops without adding separate keyframes:

```css
.dot:nth-child(2) {
  animation-delay: -200ms;
}

.dot:nth-child(3) {
  animation-delay: -400ms;
}
```

## Multiple animations and composition

Comma-separated animation lists can target the same element:

```css
@keyframes enter {
  from {
    opacity: 0;
    transform: translateY(0.5rem);
  }
}

@keyframes glow {
  to {
    box-shadow: 0 0 1rem gold;
  }
}

.badge {
  animation:
    enter 240ms ease-out both,
    glow 1.2s 240ms ease-in-out infinite alternate;
}
```

By default, animations that affect the same property use replacement composition, and later effects can override earlier ones. `animation-composition` introduces `add` and `accumulate` behavior for compositable values, but engines and value types have gained this capability at different times. Use feature detection and verify the exact property before relying on additive results.

Keeping separate concerns on nested wrappers is often more predictable: one element can translate while its child scales.

## Lifecycle and events

An animation is created when a non-`none` animation name begins applying. Removing and immediately re-adding an identical class does not guarantee a distinct style change or restart.

The events `animationstart`, `animationiteration`, `animationend`, and `animationcancel` can observe playback. They should not be the only source of application correctness: removal, cancellation, reduced-motion styles, or a zero duration can change which events occur.

## Practice

Create a three-dot pending indicator. Each dot should rise and fade in sequence without three different keyframe definitions. It must expose a stable text label and become static when reduced motion is requested.

## Solution

```html
<span class="pending" role="status">
  <span class="pending__label">Saving</span>
  <span class="pending__dots" aria-hidden="true">
    <span></span><span></span><span></span>
  </span>
</span>
```

```css
@keyframes pending-dot {
  0%,
  100% {
    opacity: 0.4;
    transform: translateY(0);
  }
  50% {
    opacity: 1;
    transform: translateY(-0.3rem);
  }
}

.pending {
  display: inline-flex;
  align-items: baseline;
  gap: 0.4rem;
}

.pending__dots {
  display: inline-flex;
  gap: 0.2rem;
}

.pending__dots > span {
  width: 0.35rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background: currentColor;
  animation: pending-dot 750ms ease-in-out infinite;
}

.pending__dots > span:nth-child(2) {
  animation-delay: -500ms;
}

.pending__dots > span:nth-child(3) {
  animation-delay: -250ms;
}

@media (prefers-reduced-motion: reduce) {
  .pending__dots > span {
    animation: none;
    opacity: 0.75;
  }
}
```

The negative delays place one shared animation at three timeline positions. The live status remains understandable because the word “Saving” carries the meaning rather than the motion.
