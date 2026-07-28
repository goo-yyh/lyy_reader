# Challenge: Dismiss on Outside Interaction

Create a custom hook that closes a popover when a pointer interaction begins outside both the trigger and the popover. Also support Escape and predictable focus restoration.

## Acceptance criteria

- Clicking the trigger toggles the popover.
- Pointer interaction inside the wrapper does not dismiss it.
- Pointer interaction elsewhere dismisses it.
- Escape dismisses it and returns focus to the trigger.
- The trigger exposes `aria-expanded` and `aria-controls`.
- The hook always calls the latest callback and removes its document listener.
- Event handling still works when a descendant stops bubbling.

## Hints

1. Put the trigger and popover under one wrapper ref.
2. Listen to `pointerdown` on `document` in the capture phase.
3. `event.composedPath()` is more robust than checking only `event.target`, especially across shadow DOM boundaries.
4. React's `useEffectEvent` lets an effect use the latest callback without resubscribing for every render.

## Reference solution

```jsx
import * as React from 'react';

function useOnPointerDownOutside(ref, onOutside) {
  const onOutsideEvent = React.useEffectEvent(onOutside);

  React.useEffect(() => {
    function handlePointerDown(event) {
      const node = ref.current;

      if (!node || event.composedPath().includes(node)) {
        return;
      }

      onOutsideEvent(event);
    }

    document.addEventListener(
      'pointerdown',
      handlePointerDown,
      true
    );

    return () => {
      document.removeEventListener(
        'pointerdown',
        handlePointerDown,
        true
      );
    };
  }, [ref]);
}

function AccountPopover() {
  const [isOpen, setIsOpen] = React.useState(false);
  const wrapperRef = React.useRef(null);
  const triggerRef = React.useRef(null);

  useOnPointerDownOutside(wrapperRef, () => {
    setIsOpen(false);
  });

  React.useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () =>
      document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <div ref={wrapperRef}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="account-popover"
        onClick={() => setIsOpen((current) => !current)}
      >
        Account
      </button>

      {isOpen && (
        <div id="account-popover">
          <p>Signed in as reader@example.test</p>
          <a href="/account">Account settings</a>
        </div>
      )}
    </div>
  );
}

export { useOnPointerDownOutside };
export default AccountPopover;
```

## Edge cases and tests

Test the trigger, popover content, a nested element, an unrelated element, Escape, and unmount. Replace the callback after a rerender and confirm the current callback runs without a new listener. Pointer events unify mouse, pen, and touch, but an interface may also move focus without a pointer; decide whether focus leaving should dismiss based on the popover's purpose.

Content rendered through a portal is not physically inside the wrapper. If a portal belongs to the same interaction, pass multiple refs or another ownership test. A modal dialog needs a full dialog pattern—focus containment, an accessible name, background behavior, and focus restoration—not just an outside-click hook.
