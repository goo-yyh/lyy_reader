# Animation Workshop: Complete Solutions

These three exercises combine stable hit targets, transform composition, duplicated visual text, action-driven entry and exit, cancellation, focus behavior, and reduced motion. The examples use only browser primitives.

## Exercise 1: Sneaker zoom

### Requirements

- Scale and rotate the product artwork on hover and keyboard focus.
- Keep the button's hit target and focus outline stationary.
- Preserve a non-motion state cue.
- Remove travel in reduced-motion mode.

### Complete solution

```html
<button class="product-card" type="button">
  <span class="product-card__art" aria-hidden="true">👟</span>
  <span class="product-card__label">View running shoe</span>
</button>
```

```css
.product-card {
  display: grid;
  gap: 0.75rem;
  width: 14rem;
  padding: 1.25rem;
  border: 2px solid transparent;
  border-radius: 1rem;
  color: #17324d;
  background: #e8f2ff;
  cursor: pointer;
}

.product-card__art {
  display: grid;
  place-items: center;
  min-height: 8rem;
  font-size: 5rem;
  transform: rotate(-6deg) scale(1);
  transition:
    transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1),
    filter 220ms linear;
}

.product-card:is(:hover, :focus-visible) {
  border-color: #2867a3;
}

.product-card:is(:hover, :focus-visible) .product-card__art {
  filter: saturate(1.15);
  transform: rotate(2deg) scale(1.12);
}

.product-card:focus-visible {
  outline: 3px solid #ffbf47;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .product-card__art {
    transition: filter 120ms linear;
    transform: none;
  }

  .product-card:is(:hover, :focus-visible) .product-card__art {
    transform: none;
  }
}
```

The parent button never moves. Border and saturation changes preserve feedback when scaling and rotation are removed.

## Exercise 2: Navigation link flip-up

### Requirements

- Show a second visual copy of the label sliding upward.
- Expose the link text only once to assistive technology.
- Support hover and `:focus-visible`.
- Fall back to a static underline with reduced motion.

### Complete solution

```html
<a class="flip-link" href="/documentation">
  <span class="visually-hidden">Documentation</span>
  <span class="flip-link__window" aria-hidden="true">
    <span class="flip-link__track">
      <span>Documentation</span>
      <span>Documentation</span>
    </span>
  </span>
</a>
```

```css
.flip-link {
  display: inline-block;
  color: #174d7d;
  text-decoration-thickness: 0.12em;
  text-underline-offset: 0.2em;
}

.flip-link__window {
  display: block;
  height: 1.4em;
  overflow: hidden;
  line-height: 1.4;
}

.flip-link__track {
  display: grid;
  transform: translateY(0);
  transition: transform 180ms ease-out;
}

.flip-link:is(:hover, :focus-visible) .flip-link__track {
  transform: translateY(-50%);
}

.flip-link:focus-visible {
  outline: 3px solid #ffbf47;
  outline-offset: 3px;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .flip-link {
    text-decoration-line: underline;
  }

  .flip-link__track,
  .flip-link:is(:hover, :focus-visible) .flip-link__track {
    transform: none;
    transition: none;
  }
}
```

The visual labels are hidden from the accessibility tree. The off-screen text gives the link one stable accessible name.

## Exercise 3: Modal entry and exit

### Requirements

- Use the native `dialog` element for modal behavior.
- Animate both entry and exit without delaying semantic opening.
- Respect Escape and explicit buttons.
- Cancel stale effects during rapid open/close actions.
- Skip movement in reduced-motion mode.

### Complete solution

```html
<button class="modal-open" type="button">Edit account</button>

<dialog class="account-modal" data-state="closed">
  <form class="account-modal__form">
    <h2>Edit account</h2>
    <label>
      Display name
      <input name="displayName" required autofocus>
    </label>
    <div class="account-modal__actions">
      <button class="modal-cancel" type="button">Cancel</button>
      <button type="submit">Save</button>
    </div>
  </form>
</dialog>
```

```css
.account-modal {
  width: min(28rem, calc(100vw - 2rem));
  padding: 0;
  border: 0;
  border-radius: 0.8rem;
  color: #17324d;
  background: white;
  box-shadow: 0 1.25rem 4rem rgb(0 0 0 / 0.28);
}

.account-modal::backdrop {
  background: rgb(8 20 32 / 0.58);
}

.account-modal__form {
  display: grid;
  gap: 1rem;
  padding: 1.25rem;
}

.account-modal__actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
}
```

```js
const modal = document.querySelector('.account-modal');
const modalOpen = document.querySelector('.modal-open');
const modalCancel = modal.querySelector('.modal-cancel');
const modalForm = modal.querySelector('form');
const reducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

let effect = null;
let actionToken = 0;

async function playModal(keyframes) {
  effect?.cancel();

  if (reducedMotion.matches) {
    effect = null;
    return;
  }

  effect = modal.animate(keyframes, {
    duration: 220,
    easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    fill: 'both',
  });

  try {
    await effect.finished;
  } catch {
    // A newer action canceled this visual phase.
  }
}

async function openModal() {
  const token = ++actionToken;

  if (!modal.open) {
    modal.showModal();
  }

  modal.dataset.state = 'opening';

  await playModal([
    { opacity: 0, transform: 'translateY(0.75rem) scale(0.98)' },
    { opacity: 1, transform: 'translateY(0) scale(1)' },
  ]);

  if (token === actionToken) {
    modal.dataset.state = 'open';
    effect?.cancel();
    effect = null;
  }
}

async function closeModal(returnValue) {
  if (!modal.open) {
    return;
  }

  const token = ++actionToken;
  modal.dataset.state = 'closing';

  await playModal([
    { opacity: 1, transform: 'translateY(0) scale(1)' },
    { opacity: 0, transform: 'translateY(0.5rem) scale(0.98)' },
  ]);

  if (token === actionToken && modal.open) {
    modal.close(returnValue);
    modal.dataset.state = 'closed';
    effect?.cancel();
    effect = null;
  }
}

modalOpen.addEventListener('click', openModal);
modalCancel.addEventListener('click', () => closeModal('cancel'));

modal.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeModal('cancel');
});

modalForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (modalForm.reportValidity()) {
    closeModal('save');
  }
});

modal.addEventListener('close', () => {
  actionToken++;
  effect?.cancel();
  effect = null;
  modal.dataset.state = 'closed';
});
```

`showModal()` establishes modal semantics before the entrance begins. Exit waits for its own cancelable effect, then calls `close()`. Native dialog behavior restores focus to the invoking control in normal use; verify focus restoration in the actual application, especially when the trigger can be removed.

## Completion checklist

- Static endpoints are correct without animation.
- Hit targets and focus outlines do not move unexpectedly.
- Application state does not depend on end events.
- Temporary effects are cancelable and cleaned up.
- Reduced motion preserves meaning and removes unnecessary travel.
- Real target browsers and representative devices are tested.
