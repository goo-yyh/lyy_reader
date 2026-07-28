# Refs Revisited

A ref object keeps the same identity between renders while its mutable `current` property can change:

```jsx
const elementRef = useRef(null);
```

During render, `elementRef.current` is usually still `null`. After React commits the DOM node, it assigns that node to `current`. Effects run after the commit, so they can read the assigned node.

This timing explains why a visibility Hook should receive the ref object rather than `elementRef.current`.

## Observing a stable element

```jsx
// useIsOnscreen.js
import {
  useEffect,
  useState,
} from 'react';

function useIsOnscreen(
  elementRef,
  {
    root = null,
    rootMargin = '0px',
    threshold = 0,
  } = {}
) {
  const [isOnscreen, setIsOnscreen] =
    useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (element === null) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOnscreen(entry.isIntersecting);
      },
      {
        root,
        rootMargin,
        threshold,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [
    elementRef,
    root,
    rootMargin,
    threshold,
  ]);

  return isOnscreen;
}

export default useIsOnscreen;
```

```jsx
// App.js
import { useRef } from 'react';

import useIsOnscreen from './useIsOnscreen';

function App() {
  const elementRef = useRef(null);
  const isOnscreen =
    useIsOnscreen(elementRef);

  return (
    <>
      <p>
        Target visible: {isOnscreen ? 'Yes' : 'No'}
      </p>
      <div ref={elementRef}>Observed target</div>
    </>
  );
}

export default App;
```

The ref object already exists when the Hook is called. By the time the effect runs, React has mutated `elementRef.current` to contain the DOM node.

This alternative is unreliable:

```diff
- const isOnscreen = useIsOnscreen(elementRef);
+ const isOnscreen = useIsOnscreen(elementRef.current);
```

It reads a ref during render and passes only the current value, which is initially `null`. Later mutation of the ref object cannot update that copied argument.

## When the target can change

The object-ref version is suitable when the same DOM node is mounted with the component. If the target appears conditionally or can be replaced, use a callback ref so the node itself becomes reactive state:

```jsx
import {
  useCallback,
  useEffect,
  useState,
} from 'react';

function useIsOnscreen() {
  const [node, setNode] = useState(null);
  const [isOnscreen, setIsOnscreen] =
    useState(false);

  const ref = useCallback((nextNode) => {
    setNode(nextNode);

    return () => {
      setNode(null);
    };
  }, []);

  useEffect(() => {
    if (node === null) {
      setIsOnscreen(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOnscreen(entry.isIntersecting);
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [node]);

  return [ref, isOnscreen];
}
```

React 19 supports cleanup functions returned from callback refs. The stable `useCallback` identity prevents React from detaching and reattaching the ref on every render.

Use state for information that affects rendering and refs for mutable values or DOM nodes that do not themselves trigger a render. The official [`useRef` reference](https://react.dev/reference/react/useRef) and [`IntersectionObserver` reference](https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver) provide the underlying APIs.
