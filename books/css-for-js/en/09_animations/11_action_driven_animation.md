# Action-Driven Animation

An action-driven animation follows application state. Opening, submitting, succeeding, failing, and closing are domain events; motion visualizes the transition between them.

## Model explicit states

A binary `open` flag is sometimes enough. Components with entry and exit work often need transitional states:

```text
closed → opening → open → closing → closed
```

These states prevent contradictory work. A new open request can cancel closing, and a close request can reverse or replace opening.

The stable states must define correct semantics. When a modal is open, it must have modal focus behavior regardless of whether its entrance effect has finished. When it is closed, it must not remain in the tab order just because a fade is still visible.

## Separate state from effects

Use application state as the authority:

```js
function setDisclosureState(disclosure, open) {
  disclosure.dataset.state = open ? 'open' : 'closed';

  const button = disclosure.querySelector('button');
  button.setAttribute('aria-expanded', String(open));
}
```

CSS and animation code consume that state. An animation event may announce that a visual phase finished, but it should not decide whether the disclosure is logically open.

## Cancellation and re-entry

Users can act faster than an animation. Code must handle a second click, Escape, route changes, and component removal. A useful strategy is:

1. Cancel the current effect.
2. Increment a transition token.
3. Start the new effect from the current visual value or a clear endpoint.
4. Ignore completion from an older token.

This prevents a canceled close animation from closing a dialog after a newer open request.

## A modal lifecycle

The native `dialog` element provides top-layer placement, modal focus behavior, and Escape cancellation semantics. Animation should extend those behaviors rather than recreate them.

```html
<button class="open-dialog" type="button">Edit profile</button>

<dialog class="profile-dialog" data-state="closed">
  <form method="dialog">
    <h2>Edit profile</h2>
    <label>
      Display name
      <input name="displayName">
    </label>
    <button value="cancel">Cancel</button>
    <button value="save">Save</button>
  </form>
</dialog>
```

```css
.profile-dialog {
  border: 0;
  border-radius: 0.75rem;
  box-shadow: 0 1rem 3rem rgb(0 0 0 / 0.24);
}

.profile-dialog::backdrop {
  background: rgb(8 20 32 / 0.55);
}
```

The implementation uses the Web Animations API so entry, exit, cancellation, and completion are explicit:

```js
const dialog = document.querySelector('.profile-dialog');
const openButton = document.querySelector('.open-dialog');
const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

let transitionToken = 0;
let currentEffect = null;

async function runDialogEffect(keyframes) {
  currentEffect?.cancel();

  if (reduceMotion.matches) {
    currentEffect = null;
    return;
  }

  currentEffect = dialog.animate(keyframes, {
    duration: 220,
    easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    fill: 'both',
  });

  try {
    await currentEffect.finished;
  } catch {
    // Cancellation is expected when a newer action wins.
  }
}

async function openDialog() {
  const token = ++transitionToken;

  if (!dialog.open) {
    dialog.showModal();
  }

  dialog.dataset.state = 'opening';

  await runDialogEffect([
    { opacity: 0, transform: 'translateY(0.75rem) scale(0.98)' },
    { opacity: 1, transform: 'translateY(0) scale(1)' },
  ]);

  if (token === transitionToken) {
    dialog.dataset.state = 'open';
    currentEffect?.cancel();
    currentEffect = null;
  }
}

async function closeDialog(returnValue = '') {
  if (!dialog.open) {
    return;
  }

  const token = ++transitionToken;
  dialog.dataset.state = 'closing';

  await runDialogEffect([
    { opacity: 1, transform: 'translateY(0) scale(1)' },
    { opacity: 0, transform: 'translateY(0.5rem) scale(0.98)' },
  ]);

  if (token === transitionToken && dialog.open) {
    dialog.close(returnValue);
    dialog.dataset.state = 'closed';
    currentEffect?.cancel();
    currentEffect = null;
  }
}

openButton.addEventListener('click', openDialog);

dialog.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeDialog('cancel');
});

dialog.addEventListener('close', () => {
  transitionToken++;
  currentEffect?.cancel();
  currentEffect = null;
  dialog.dataset.state = 'closed';
});
```

A form button with `method="dialog"` closes immediately by default. If its exit motion must play, intercept that submission, perform validation and application work, then call `closeDialog` with the intended return value.

## Practice

Explain what happens if the user requests close, then open again before the exit finishes.

## Solution

`openDialog` increments `transitionToken` and `runDialogEffect` cancels the exit effect. Cancellation settles the older wait, but its captured token no longer matches, so it cannot call `dialog.close()`. The new entry effect becomes authoritative. With reduced motion, the same token checks run even though no effect is created.
