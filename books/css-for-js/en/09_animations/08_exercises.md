# Transition and Keyframe Practice

These exercises combine semantic state, CSS motion, keyboard access, and reduced-motion behavior. Each solution is complete enough to place in a small HTML document.

## Exercise 1: Pop-up help panel

Build a help button and panel with these requirements:

- The button controls `aria-expanded`.
- The panel fades and rises when opened.
- It becomes non-interactive after the exit transition.
- The button remains a stationary hit target.
- Reduced-motion users get an immediate change.

### Solution

```html
<div class="help">
  <button
    class="help__button"
    type="button"
    aria-expanded="false"
    aria-controls="help-panel"
  >
    Help
  </button>
  <div class="help__panel" id="help-panel">
    Use a strong, unique password for this account.
  </div>
</div>
```

```css
.help {
  position: relative;
  display: inline-block;
}

.help__panel {
  position: absolute;
  inset: auto auto calc(100% + 0.5rem) 0;
  width: min(18rem, 80vw);
  padding: 0.75rem;
  border: 1px solid #c7d2df;
  border-radius: 0.5rem;
  background: white;
  box-shadow: 0 0.5rem 1.5rem rgb(0 0 0 / 0.16);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translateY(0.4rem);
  transition:
    opacity 160ms ease-in,
    transform 160ms ease-in,
    visibility 0s 160ms;
}

.help[data-open='true'] .help__panel {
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
  .help__panel,
  .help[data-open='true'] .help__panel {
    transition: none;
    transform: none;
  }
}
```

```js
const help = document.querySelector('.help');
const helpButton = help.querySelector('.help__button');

helpButton.addEventListener('click', () => {
  const open = help.dataset.open === 'true';
  const nextOpen = !open;

  help.dataset.open = String(nextOpen);
  helpButton.setAttribute('aria-expanded', String(nextOpen));
});
```

The delayed `visibility` change keeps the panel visible while opacity exits, then removes it from hit testing. The open state removes that delay.

## Exercise 2: Waving hand

Make a button that plays one wave each time it is activated:

- Rotate around the lower-right side of the hand.
- Restart reliably even after rapid repeated clicks.
- Do not make motion the only confirmation.
- Skip the wave when reduced motion is requested.

### Solution

```html
<button class="wave-button" type="button">
  <span class="wave-button__icon" aria-hidden="true">👋</span>
  <span class="wave-button__label">Say hello</span>
</button>
<p class="wave-result" role="status"></p>
```

```css
@keyframes wave {
  0%,
  100% { transform: rotate(0deg); }
  25% { transform: rotate(18deg); }
  55% { transform: rotate(-12deg); }
  80% { transform: rotate(8deg); }
}

.wave-button__icon {
  display: inline-block;
  transform-origin: 70% 80%;
}

.wave-button__icon.is-waving {
  animation: wave 420ms ease-in-out;
}

@media (prefers-reduced-motion: reduce) {
  .wave-button__icon.is-waving {
    animation: none;
  }
}
```

```js
const waveButton = document.querySelector('.wave-button');
const waveIcon = waveButton.querySelector('.wave-button__icon');
const waveResult = document.querySelector('.wave-result');
const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

waveButton.addEventListener('click', () => {
  waveResult.textContent = 'Hello sent';

  if (reduceMotion.matches) {
    return;
  }

  waveIcon.classList.add('is-waving');

  for (const animation of waveIcon.getAnimations()) {
    animation.currentTime = 0;
    animation.play();
  }
});

function clearWaveState() {
  waveIcon.classList.remove('is-waving');
}

waveIcon.addEventListener('animationend', clearWaveState);
waveIcon.addEventListener('animationcancel', clearWaveState);
```

The status text confirms the action independently. Timeline control restarts an existing animation, while the end and cancellation handlers remove the temporary styling hook.
