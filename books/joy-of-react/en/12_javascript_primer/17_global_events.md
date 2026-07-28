# Global Events

React event props are the normal choice for elements rendered by React:

```jsx
function Form() {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <button type="submit">Save</button>
    </form>
  );
}
```

Use `addEventListener` when the event target is outside that element tree, such as `window`, `document`, a media query, or a third-party event target.

## Registering a listener

Specify the target, event type, and callback:

```js
function handleResize() {
  console.log(window.innerWidth);
}

window.addEventListener('resize', handleResize);
```

The callback receives an event object. Its exact properties depend on the event type:

```js
function handleKeyDown(event) {
  if (event.key === 'Escape') {
    closeDialog();
  }
}

window.addEventListener('keydown', handleKeyDown);
```

## Removing listeners

Manual removal needs the same target, type, callback reference, and capture setting:

```js
window.addEventListener('keydown', handleKeyDown);
window.removeEventListener('keydown', handleKeyDown);
```

These inline functions are different objects, so the second call does not remove the first listener:

```js
window.addEventListener('click', () => console.log('click'));
window.removeEventListener('click', () => console.log('click'));
```

Store the callback or define it with a name when manual cleanup is required.

## Listener options

Options can describe lifecycle and browser behavior:

```js
const controller = new AbortController();

window.addEventListener('scroll', handleScroll, {
  passive: true,
  signal: controller.signal,
});

controller.abort();
```

- `once: true` removes the listener after its first invocation.
- `passive: true` promises not to call `preventDefault`, which helps the browser handle scrolling.
- `signal` removes the listener when the associated controller aborts.
- `capture: true` listens during the capture phase rather than the default bubble phase.

Use `passive` only when cancellation is not needed.

## Global listeners in React

An effect should mirror setup with cleanup:

```jsx
import { useEffect } from 'react';

function EscapeListener({ onEscape }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onEscape();
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onEscape]);

  return null;
}
```

If `onEscape` changes identity, React removes the old listener before installing the new one. A component that owns a dialog can often keep this logic near the dialog rather than mounting a permanent application-wide listener.

High-frequency events such as `scroll`, `resize`, and `pointermove` can fire often. Keep handlers small, avoid forced layout, and use `requestAnimationFrame`, throttling, or debouncing only when measurement shows a need.

## Practice

Implement `subscribeToEscape(onEscape)`. It should call `onEscape` only for an unmodified Escape key press and return a function that removes the subscription.

## Solution

```js
function subscribeToEscape(onEscape) {
  function handleKeyDown(event) {
    const hasModifier =
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey;

    if (event.key === 'Escape' && !hasModifier) {
      onEscape();
    }
  }

  window.addEventListener('keydown', handleKeyDown);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };
}
```

The cleanup closes over the exact callback reference used for registration.
