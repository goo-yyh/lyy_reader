# CSS Transitions

A transition interpolates a CSS property from its previous computed value to a new computed value. It does not create the state change; selectors, attributes, classes, or inline styles do that. The transition describes how the visual value catches up.

```css
.button {
  background: #2867a3;
  transform: translateY(0);
  transition:
    background-color 160ms linear,
    transform 180ms ease-out;
}

.button:is(:hover, :focus-visible) {
  background: #174d7d;
  transform: translateY(-2px);
}
```

Declare transitions on the base rule when both the forward and reverse state should animate. If the declaration exists only in `:hover`, it disappears as soon as hover ends, so the reverse change may snap.

## The transition properties

The shorthand combines four concepts:

```css
.panel {
  transition:
    opacity 200ms ease-out 40ms,
    transform 240ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
```

- `transition-property` chooses the properties.
- `transition-duration` sets active time.
- `transition-timing-function` maps linear progress to eased progress.
- `transition-delay` postpones the start; a negative delay begins partway through.

Prefer an explicit property list over `transition: all`. `all` can animate a future maintenance change accidentally, including an expensive layout property or a value that should switch immediately.

When longhand lists have different lengths, CSS repeats or truncates values according to its list-matching rules. Keeping each transition together in the shorthand is usually easier to audit.

## Timing functions

Timing changes perceived weight and causality:

- `linear` maintains constant progress. It suits continuous indicators more often than direct manipulation.
- `ease-out` moves quickly at first and settles into the destination. It often feels responsive for entering elements.
- `ease-in` starts slowly and accelerates. It can suit an element leaving the current focus.
- `ease-in-out` emphasizes both endpoints and works for movement between two visible locations.
- `cubic-bezier()` defines a custom curve.
- `steps()` advances in discrete intervals, which is useful for sprite frames or counters.

A duration and curve form one system. A dramatic curve can feel abrupt at a short duration and sluggish at a long one. Test the interaction rather than selecting values in isolation.

## Interruption and reversal

Transitions are interruptible. If the target value changes halfway through, the browser starts from the current interpolated value instead of jumping back to the original endpoint. Reversing transitions also use shortening behavior so a quick hover in and out does not always consume two full durations.

Do not use `transitionend` as the only way to restore correctness. The event may not fire when a transition is canceled, the element is removed, or the duration becomes zero. State and semantics should remain correct before the event; use the event only for cleanup or enhancement.

## Interpolable, discrete, and non-animatable values

Properties have different animation types:

- Numbers, lengths, colors, and compatible transforms can usually be interpolated.
- Discrete values switch at a defined point instead of producing intermediate values.
- Some properties are not animatable.

`height: auto` cannot generally be interpolated against a length because the used size depends on layout. Animate a measured length, a compatible grid track, or a visual wrapper instead, and test the chosen technique with dynamic content.

Modern CSS can opt discrete properties into transitions with `transition-behavior: allow-discrete`. `@starting-style` can supply a before-change style for an element that has just become rendered:

```css
.toast {
  display: block;
  opacity: 1;
  transform: translateY(0);
  transition:
    opacity 180ms ease-out,
    transform 180ms ease-out,
    display 180ms allow-discrete;
}

.toast.is-closed {
  display: none;
  opacity: 0;
  transform: translateY(0.5rem);
}

@starting-style {
  .toast {
    opacity: 0;
    transform: translateY(0.5rem);
  }
}
```

Discrete-transition and starting-style behavior has reached modern engines at different times. Treat it as progressive enhancement: verify target browsers and keep the open and closed states usable when `display` switches immediately.

## Avoiding hover flicker

Never move the geometry that defines its own hover condition. Use a stationary parent as the hit target:

```css
.link {
  display: inline-block;
}

.link > span {
  display: inline-block;
  transition: transform 140ms ease-out;
}

.link:is(:hover, :focus-visible) > span {
  transform: translateY(-0.15em);
}
```

The same visual response is available to keyboard users through `:focus-visible`.

## Practice

Build a status control with two states. Its indicator should slide `1.5rem` and change color when `aria-pressed` becomes `true`. Do not use `transition: all`, and provide a reduced-motion branch.

## Solution

```html
<button class="status-toggle" type="button" aria-pressed="false">
  <span class="status-toggle__track" aria-hidden="true">
    <span class="status-toggle__thumb"></span>
  </span>
  Notifications
</button>
```

```css
.status-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
}

.status-toggle__track {
  width: 3rem;
  padding: 0.15rem;
  border-radius: 999px;
  background: #77808a;
  transition: background-color 180ms linear;
}

.status-toggle__thumb {
  display: block;
  width: 1.2rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background: white;
  transform: translateX(0);
  transition: transform 180ms ease-out;
}

.status-toggle[aria-pressed='true'] .status-toggle__track {
  background: #16734b;
}

.status-toggle[aria-pressed='true'] .status-toggle__thumb {
  transform: translateX(1.5rem);
}

@media (prefers-reduced-motion: reduce) {
  .status-toggle__track,
  .status-toggle__thumb {
    transition-duration: 0.01ms;
  }
}
```

```js
const toggle = document.querySelector('.status-toggle');

toggle.addEventListener('click', () => {
  const pressed = toggle.getAttribute('aria-pressed') === 'true';
  toggle.setAttribute('aria-pressed', String(!pressed));
});
```

The accessible state is stored in `aria-pressed`; CSS only visualizes it. If motion is reduced or unavailable, the color and final thumb position still communicate the state.
