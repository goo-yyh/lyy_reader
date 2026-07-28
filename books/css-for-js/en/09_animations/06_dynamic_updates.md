# Controlling Animation at Runtime

CSS defines animation effects, while application state decides when they should exist and whether they should run. Keep those responsibilities separate: a class or attribute should describe state, and CSS should describe its visual response.

## Runtime parameters with custom properties

Custom properties let one animation accept measured or state-dependent values:

```css
@keyframes slide-in {
  from {
    transform: translateX(var(--enter-distance, 1rem));
    opacity: 0;
  }
}

.message {
  animation:
    slide-in var(--enter-duration, 220ms) ease-out;
}
```

```js
const message = document.querySelector('.message');

message.style.setProperty('--enter-distance', '24px');
message.style.setProperty('--enter-duration', '280ms');
```

Validate values before placing untrusted data into style declarations. Prefer known numeric inputs converted to explicit units.

## Playing and pausing

`animation-play-state` pauses the timeline at its current position:

```css
@keyframes spin {
  to {
    transform: rotate(1turn);
  }
}

.spinner {
  animation: spin 800ms linear infinite;
  animation-play-state: running;
}

.spinner[data-paused='true'] {
  animation-play-state: paused;
}
```

Pausing does not reset the animation. When the value returns to `running`, playback continues from the same current time.

The Web Animations API exposes CSS-generated animations through `getAnimations()`:

```js
const spinner = document.querySelector('.spinner');
const [animation] = spinner.getAnimations();

animation?.pause();
animation?.play();
```

The returned list can include transitions and animations on descendants when the subtree option is requested. Select the intended effect deliberately instead of assuming array position in a complex component.

## Restarting without layout hacks

Removing and re-adding a class in the same rendering update may be coalesced. Reading layout between writes can force a synchronous layout, but that is a fragile and potentially expensive restart technique.

If the effect already exists, control its timeline directly:

```js
function restartAnimations(element) {
  for (const animation of element.getAnimations()) {
    animation.currentTime = 0;
    animation.play();
  }
}
```

For a fresh one-shot effect, `Element.animate()` returns an `Animation` object:

```js
function celebrate(element) {
  const effect = element.animate(
    [
      { transform: 'scale(1)', opacity: 1 },
      { transform: 'scale(1.12)', opacity: 0.7 },
      { transform: 'scale(1)', opacity: 1 },
    ],
    {
      duration: 320,
      easing: 'ease-out',
    }
  );

  return effect.finished;
}
```

The `finished` promise rejects if the animation is canceled. Callers that allow cancellation should handle that path.

## Cleanup and reduced motion

An animation object can keep references and continue consuming work after a component no longer needs it. Cancel imperative effects during cleanup:

```js
const effect = element.animate(keyframes, options);

function cleanup() {
  effect.cancel();
}
```

Before starting an ornamental imperative animation, read the preference:

```js
const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

if (!reduceMotion) {
  celebrate(element).catch(() => {});
}
```

The application must still apply its final state when the effect is skipped.

## Practice

Create a button that pauses and resumes a rotating indicator. Its `aria-pressed` state and label must remain correct even when reduced-motion CSS removes the animation.

## Solution

```html
<span class="runtime-demo">
  <span class="runtime-demo__indicator" aria-hidden="true"></span>
  <button class="runtime-demo__toggle" type="button" aria-pressed="false">
    Pause indicator
  </button>
</span>
```

```css
@keyframes runtime-spin {
  to {
    transform: rotate(1turn);
  }
}

.runtime-demo {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
}

.runtime-demo__indicator {
  width: 1.25rem;
  aspect-ratio: 1;
  border: 0.25rem solid #ccd5df;
  border-top-color: #2867a3;
  border-radius: 50%;
  animation: runtime-spin 800ms linear infinite;
}

.runtime-demo[data-paused='true'] .runtime-demo__indicator {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .runtime-demo__indicator {
    animation: none;
  }
}
```

```js
const demo = document.querySelector('.runtime-demo');
const button = demo.querySelector('.runtime-demo__toggle');

button.addEventListener('click', () => {
  const paused = demo.dataset.paused === 'true';
  const nextPaused = !paused;

  demo.dataset.paused = String(nextPaused);
  button.setAttribute('aria-pressed', String(nextPaused));
  button.textContent = nextPaused
    ? 'Resume indicator'
    : 'Pause indicator';
});
```

The state remains meaningful even if no animation object exists. CSS interprets that state when motion is available.
