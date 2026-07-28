# Animation Orchestration

Orchestration coordinates several effects so they read as one state change. The goal is hierarchy and causality, not making every element move.

## Parallel, sequential, and staggered work

Three timing relationships cover most interfaces:

- **Parallel** effects begin together, such as a backdrop fading while a dialog rises.
- **Sequential** effects wait for a meaningful predecessor, such as content appearing after a container opens.
- **Staggered** effects share one pattern with small offset starts.

Choose relationships from the information structure. If child items already belong to a visible container, a large decorative delay makes the interface feel slower without explaining anything.

## CSS staggering with an index

A custom property can assign an offset without duplicating keyframes:

```html
<ul class="results" aria-label="Search results">
  <li style="--item-index: 0">Alpha</li>
  <li style="--item-index: 1">Beta</li>
  <li style="--item-index: 2">Gamma</li>
</ul>
```

```css
@keyframes result-enter {
  from {
    opacity: 0;
    transform: translateY(0.4rem);
  }
}

.results > li {
  animation: result-enter 200ms ease-out both;
  animation-delay:
    calc(min(var(--item-index), 6) * 35ms);
}

@media (prefers-reduced-motion: reduce) {
  .results > li {
    animation: none;
  }
}
```

The `min()` cap prevents a long list from accumulating an excessive wait. For virtualized or frequently updated lists, animating only newly inserted visible items is usually clearer.

## Coordinate from real completion

Avoid a JavaScript timeout that merely guesses when CSS should finish. Durations can change through media queries, themes, browser settings, or interruption. Observe the actual animation object when one phase truly depends on another.

```js
async function waitForAnimations(element, options = {}) {
  const animations = element.getAnimations(options);
  await Promise.allSettled(
    animations.map((animation) => animation.finished)
  );
}
```

`Promise.allSettled` handles cancellation without rejecting the entire group. The application still needs a cancellation token or state check so an old sequence cannot commit after a newer action.

Many phases do not need a hard dependency. Starting the backdrop and panel together is more responsive than waiting for one to finish before the other starts.

## Imperative orchestration

The Web Animations API can build a coordinated group while retaining explicit cancellation:

```js
function createEntrance(root) {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (reduceMotion) {
    return {
      finished: Promise.resolve(),
      cancel() {},
    };
  }

  const backdrop = root.querySelector('.modal__backdrop');
  const panel = root.querySelector('.modal__panel');
  const items = root.querySelectorAll('.modal__item');

  const animations = [
    backdrop.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      { duration: 160, easing: 'linear' }
    ),
    panel.animate(
      [
        { opacity: 0, transform: 'translateY(0.75rem)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      {
        duration: 220,
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      }
    ),
    ...Array.from(items, (item, index) =>
      item.animate(
        [
          { opacity: 0, transform: 'translateY(0.25rem)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        {
          duration: 160,
          delay: 80 + Math.min(index, 5) * 30,
          easing: 'ease-out',
          fill: 'backwards',
        }
      )
    ),
  ];

  return {
    finished: Promise.allSettled(
      animations.map((animation) => animation.finished)
    ),
    cancel() {
      for (const animation of animations) {
        animation.cancel();
      }
    },
  };
}
```

The underlying DOM and CSS should already represent the final open state. These effects begin from temporary visual values and release control after finishing. If the modal closes early, call `cancel()` before starting the exit sequence.

## Orchestration in component systems

Keep ownership clear:

- The parent owns the phase: entering, open, or exiting.
- Children receive an index or delay token.
- One cleanup path cancels every effect created for that phase.
- Stable state is committed independently of animation completion.

Avoid a chain where each child owns a timer that starts the next child. That structure is difficult to cancel and produces stale callbacks when the tree changes.

## Practice

Animate a navigation list with four items. The list should fade in immediately; items should follow at `30ms` intervals, capped so future items never wait more than `90ms`. Remove all travel in reduced-motion mode.

## Solution

```css
@keyframes nav-list-enter {
  from { opacity: 0; }
}

@keyframes nav-item-enter {
  from {
    opacity: 0;
    transform: translateX(-0.35rem);
  }
}

.nav-list {
  animation: nav-list-enter 140ms linear;
}

.nav-list > li {
  animation: nav-item-enter 180ms ease-out both;
  animation-delay:
    calc(min(var(--item-index), 3) * 30ms);
}

@media (prefers-reduced-motion: reduce) {
  .nav-list,
  .nav-list > li {
    animation: none;
  }
}
```

The container establishes the primary state immediately. The short, capped child stagger adds hierarchy without making later content wait indefinitely.
