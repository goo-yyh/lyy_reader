# Challenge: Scroll Position Hook

Build a reusable React hook that reports the document's horizontal and vertical scroll position.

## Acceptance criteria

- Return an object with numeric `x` and `y` properties.
- Read the current position when the component mounts; do not wait for the first scroll.
- Update after horizontal or vertical scrolling.
- Remove listeners and cancel scheduled work on unmount.
- Avoid a React state update for every raw scroll event.
- Return `{ x: 0, y: 0 }` when rendered where `window` is unavailable.

## Hints

1. A scroll listener is an external subscription, so install and remove it in an effect.
2. Mark the listener as passive because it never calls `preventDefault()`.
3. Use `requestAnimationFrame` to combine many events into at most one update per painted frame.

## Reference solution

```jsx
import * as React from 'react';

function readScrollPosition() {
  return {
    x: Math.round(window.scrollX),
    y: Math.round(window.scrollY),
  };
}

function useScrollPosition() {
  const [position, setPosition] = React.useState(() => {
    if (typeof window === 'undefined') {
      return { x: 0, y: 0 };
    }

    return readScrollPosition();
  });

  React.useEffect(() => {
    let frameId = 0;

    function updatePosition() {
      frameId = 0;
      setPosition(readScrollPosition());
    }

    function handleScroll() {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updatePosition);
      }
    }

    updatePosition();
    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);

      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return position;
}

export default useScrollPosition;
```

## Edge cases and tests

Test the initial value after loading a page at a restored scroll position, then test both axes with content wider and taller than the viewport. Fire several scroll events before the next animation frame and confirm that only the final position is committed. Unmount while an update is scheduled and check that no state update follows.

The hook reports document scrolling. A scrollable panel needs a different API: pass a ref, subscribe to that element, and read its `scrollLeft` and `scrollTop`. For visual effects, consider whether CSS scroll-driven animations can avoid JavaScript entirely.
