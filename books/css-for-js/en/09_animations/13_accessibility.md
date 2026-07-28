# Accessible Motion

Motion can support comprehension, but large movement, zooming, spinning, parallax, and repeated animation can also cause discomfort or make concentration difficult. Accessibility requires an alternate experience that preserves the task and information.

## The reduced-motion preference

The `prefers-reduced-motion` media feature has two values:

- `reduce` means the user has expressed a preference for less non-essential motion.
- `no-preference` means no such preference is known.

It does not diagnose a condition, and it does not mean “remove all visual feedback.” Treat it as a request to reduce the amount and intensity of motion.

## A motion-safe default

One robust pattern is to make the base experience static, then opt into travel only when no reduced-motion preference is known:

```css
@keyframes message-enter {
  from {
    opacity: 0;
    transform: translateY(0.5rem);
  }
}

.message {
  opacity: 1;
}

@media (prefers-reduced-motion: no-preference) {
  .message {
    animation: message-enter 220ms ease-out;
  }
}
```

This approach is especially useful when server-rendered markup cannot know the client preference during the first paint.

Another valid pattern defines the full effect by default and overrides it in a `reduce` query. Whichever direction you choose, keep rules scoped. A global rule that forces every duration to a tiny value can break animation-driven logic, create huge iteration counts, and remove useful focus or state feedback.

## What to reduce

Prioritize these changes:

- replace large translation or zoom with an immediate state change or a small fade;
- remove parallax and scroll-linked travel;
- stop repeated pulsing, spinning, shaking, and autoplaying decorative sequences;
- avoid full-screen spatial movement;
- preserve focus indicators, progress text, validation, and other essential feedback.

For an indeterminate loader, a static icon plus `role="status"` text can communicate waiting without continuous rotation. Do not make users wait longer because an animation was skipped.

## Reading the preference in JavaScript

Use `matchMedia`, and subscribe if the experience should react to a preference changed while the page is open:

```js
const motionQuery = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

function applyMotionPreference(event) {
  document.documentElement.dataset.reduceMotion =
    String(event.matches);
}

applyMotionPreference(motionQuery);
motionQuery.addEventListener('change', applyMotionPreference);

function cleanup() {
  motionQuery.removeEventListener('change', applyMotionPreference);
}
```

Always clean up listeners in a component lifecycle.

## A server-safe React hook

Server rendering has no operating-system media query. Defaulting the server snapshot to reduced motion avoids introducing travel before hydration:

```jsx
import { useSyncExternalStore } from 'react';

const query = '(prefers-reduced-motion: reduce)';

function getMediaQuery() {
  return typeof window === 'undefined'
    ? null
    : window.matchMedia(query);
}

function subscribe(callback) {
  const media = getMediaQuery();

  if (!media) {
    return () => {};
  }

  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
}

function getSnapshot() {
  return getMediaQuery()?.matches ?? true;
}

function getServerSnapshot() {
  return true;
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
}
```

The first hydrated client snapshot may differ from the server snapshot. Design the static state so that this correction does not hide content or replay a disruptive entrance.

## Product settings and controls

An application can offer a motion setting with `system`, `reduce`, and `full` choices. The system preference should remain the default, and a local override should be explicit and easy to reverse.

Moving, blinking, or auto-updating content that continues independently should provide a way to pause or stop when it is not essential. Pausing must stop the actual effect, not merely hide a control.

## Practice

A carousel currently slides an entire viewport width on every selection. Design its reduced-motion behavior without removing selection feedback or focus.

## Solution

```css
.carousel__panel {
  opacity: 0;
  visibility: hidden;
}

.carousel__panel[aria-hidden='false'] {
  opacity: 1;
  visibility: visible;
}

@media (prefers-reduced-motion: no-preference) {
  .carousel__panel {
    transform: translateX(1rem);
    transition:
      opacity 180ms linear,
      transform 240ms ease-out;
  }

  .carousel__panel[aria-hidden='false'] {
    transform: translateX(0);
  }
}
```

Selection state and focus management remain in application logic. The base CSS changes visibility and opacity without travel; only the no-preference branch adds a small directional cue.
