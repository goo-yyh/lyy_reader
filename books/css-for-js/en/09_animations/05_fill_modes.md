# Animation Fill Modes

An animation effect has a **before phase**, an **active phase**, and an **after phase**. `animation-fill-mode` controls whether keyframe values apply outside the active phase.

```css
@keyframes reveal {
  from {
    opacity: 0;
  }
}

.message {
  animation:
    reveal 300ms ease-out 500ms 1 normal both;
}
```

In this shorthand, `500ms` is the delay, `1` is the iteration count, `normal` is the direction, and `both` is the fill mode.

## The four values

- `none`: keyframes apply only during the active phase.
- `backwards`: during a positive delay, apply the keyframe value that will begin the first iteration.
- `forwards`: after the active phase, retain the value produced at the effect's end.
- `both`: combine backwards and forwards filling.

The filled endpoint depends on direction and iteration count. A reversed animation begins at the `100%` side. An alternating animation with an even number of iterations can finish at a different endpoint than one with an odd count.

## Backwards filling during a delay

Without backwards fill, an element can briefly show its underlying state before a delayed entrance begins:

```css
@keyframes enter {
  from {
    opacity: 0;
    transform: translateY(0.5rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.item {
  animation: enter 220ms ease-out 300ms backwards;
}
```

During the `300ms` delay, `backwards` applies the starting opacity and transform. It does not make the delay part of the active animation; it only supplies a visual value during the before phase.

## Forwards filling and underlying style

Forwards fill keeps an animation effect in the cascade after playback, but it does not rewrite the element's underlying declarations:

```css
@keyframes dismiss {
  to {
    opacity: 0;
    transform: translateX(1rem);
  }
}

.notice.is-dismissing {
  animation: dismiss 180ms ease-in forwards;
}
```

The class still describes “dismissing,” not “dismissed.” If another rule replaces the animation, or if the animation is removed, the underlying visible styles return. Persistent application state should therefore be represented by a class, attribute, DOM state, or component state rather than by fill mode alone.

Forwards fill can also keep a composited layer or animation object alive longer than expected. Remove completed decorative effects when they no longer serve a purpose.

## Prefer explicit persistent states

Use keyframes for the journey and ordinary declarations for the destination:

```css
@keyframes panel-enter {
  from {
    opacity: 0;
    transform: translateY(0.5rem);
  }
}

.panel {
  opacity: 1;
  transform: translateY(0);
}

.panel[data-state='closed'] {
  display: none;
  opacity: 0;
  transform: translateY(0.5rem);
}

.panel[data-state='opening'] {
  animation: panel-enter 220ms ease-out;
}
```

If animation is disabled, fails, or is canceled, the state selectors still define the correct result.

## Practice

A list item is inserted after a `200ms` delay, fades in, and settles at its normal position. Prevent a flash before it starts, but do not rely on fill mode to define the lasting open state.

## Solution

```css
@keyframes item-enter {
  from {
    opacity: 0;
    transform: translateY(0.4rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.list-item {
  opacity: 1;
  transform: translateY(0);
}

.list-item[data-state='entering'] {
  animation: item-enter 240ms 200ms ease-out backwards;
}

@media (prefers-reduced-motion: reduce) {
  .list-item[data-state='entering'] {
    animation: none;
  }
}
```

`backwards` supplies the hidden keyframe only during the delay. The ordinary `.list-item` declarations define the durable state, so removing `data-state` after completion does not cause a jump.
