# Challenge: Hold-to-Confirm Button

A hold-to-confirm interaction can reduce accidental activation for a consequential action. It must still provide an ordinary button path for people who do not use the configured keyboard shortcut.

## Acceptance criteria

- Holding a configurable key for `duration` milliseconds calls `onConfirm` exactly once.
- Releasing early cancels the action and resets progress.
- Repeated `keydown` events do not restart or duplicate the action.
- The shortcut does not fire while the user is typing in an input, textarea, select, or editable element.
- Clicking, tapping, pressing Enter, or pressing Space on the button confirms immediately.
- A `--progress` custom property receives a value from 0 through 1.
- Global listeners, animation frames, and timers are cleaned up.

## Hints

1. Record the start time in a ref and use `requestAnimationFrame` to derive progress from elapsed time.
2. A ref can hold the active frame ID and whether the current hold already completed.
3. Keep native `<button>` activation; the global shortcut is an enhancement, not the only input method.

## Reference solution

```jsx
import * as React from 'react';

function isEditableElement(target) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  );
}

function HoldToConfirm({
  shortcut = 'x',
  duration = 1000,
  onConfirm,
}) {
  const [progress, setProgress] = React.useState(0);
  const [confirmed, setConfirmed] = React.useState(false);
  const startedAt = React.useRef(null);
  const frameId = React.useRef(0);
  const completed = React.useRef(false);
  const confirmFromEffect = React.useEffectEvent(onConfirm);

  function handleButtonClick() {
    setProgress(1);
    setConfirmed(true);
    onConfirm();
  }

  React.useEffect(() => {
    function cancelFrame() {
      if (frameId.current !== 0) {
        window.cancelAnimationFrame(frameId.current);
        frameId.current = 0;
      }
    }

    function resetHold() {
      startedAt.current = null;
      cancelFrame();

      if (!completed.current) {
        setProgress(0);
      }

      completed.current = false;
    }

    function update(now) {
      if (startedAt.current === null) {
        return;
      }

      const nextProgress = Math.min(
        (now - startedAt.current) / duration,
        1
      );
      setProgress(nextProgress);

      if (nextProgress === 1) {
        startedAt.current = null;
        frameId.current = 0;
        completed.current = true;
        setProgress(1);
        setConfirmed(true);
        confirmFromEffect();
        return;
      }

      frameId.current = window.requestAnimationFrame(update);
    }

    function handleKeyDown(event) {
      if (
        event.repeat ||
        isEditableElement(event.target) ||
        event.key.toLowerCase() !== shortcut.toLowerCase() ||
        startedAt.current !== null
      ) {
        return;
      }

      completed.current = false;
      startedAt.current = performance.now();
      frameId.current = window.requestAnimationFrame(update);
    }

    function handleKeyUp(event) {
      if (event.key.toLowerCase() === shortcut.toLowerCase()) {
        resetHold();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', resetHold);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', resetHold);
      cancelFrame();
    };
  }, [duration, shortcut]);

  React.useEffect(() => {
    if (!confirmed) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setConfirmed(false);
      setProgress(0);
    }, 400);

    return () => window.clearTimeout(timeoutId);
  }, [confirmed]);

  return (
    <button
      type="button"
      className={confirmed ? 'confirmed' : undefined}
      style={{ '--progress': progress }}
      onClick={handleButtonClick}
    >
      Hold {shortcut.toUpperCase()} or activate this button
    </button>
  );
}

export default HoldToConfirm;
```

## Edge cases and tests

Use fake timers or a controllable animation-frame clock to test just below and at the duration boundary. Verify early release, key repeat, window blur, unmount during a hold, and a second hold after success. Focus a text input and type the shortcut to confirm nothing happens. Then activate the native button with pointer, Enter, and Space.

Global shortcuts can conflict with browser or assistive-technology commands. Make them visible, configurable, and optional in a real product. A destructive action may also need an undo path or a separate confirmation step.
