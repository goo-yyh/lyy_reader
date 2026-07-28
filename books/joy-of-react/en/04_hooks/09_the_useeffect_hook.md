# The useEffect hook

Rendering should remain a pure calculation of UI from props and state. Effects handle work that synchronizes a component with systems outside that calculation, such as browser APIs, storage, timers, or the network.

## Effects and dependencies

- In the first two modules of the course, we've spoken about the "core React loop": We give React a chunk of JSX, and it produces the resulting DOM. When the JSX changes (eg. because the state or props change), React will update the DOM to match, always keeping it in sync. This is React's main job, its primary purpose.
- But what about for things that fall outside of this main job? For example, what if we want to update the document's title, to include a state variable?
- This is known as a side effect. Other examples of side effects include interacting with Local Storage, or making network requests.
- React gives us a specific tool for synchronizing with external systems: the `useEffect` hook. React schedules the setup function after a commit when its dependencies require it.
- Why not do the work directly in the component? Well, we can, but `useEffect` gives us additional tools.
- We can specify dependencies so that the effect only runs sometimes, when a particular value has changed. For example:

```js
React.useEffect(() => {
  // Effect logic
  document.title = `(${count}) — Counter 2.0`;
}, [count]);
```

- By specifying `[count]`, we're saying that the Effect should run after the initial commit and again after a later commit where `count` changed according to `Object.is`.
- Effect timing depends on whether an interaction caused the update and on browser scheduling. Do not rely on a fixed delay. If visual work must happen before paint, `useLayoutEffect` may be the appropriate tool.

## Complete example

```jsx
import React from 'react';
import {
  ChevronUp,
  ChevronsUp,
  ChevronDown,
  ChevronsDown,
  RotateCcw,
  Hash,
} from 'react-feather';

function Counter({ name, initialVal = 0 }) {
  const [count, setCount] = React.useState(initialVal);

  React.useEffect(() => {
    document.title = `(${count}) — Counter 2.0`;
    console.log('Document title is:', document.title);
  }, [count]);

  return (
    <>
      <h2>Hi {name}!</h2>
      <div className="wrapper">
        <p>
          <span>Current value:</span>
          <span className="count">{count}</span>
        </p>
        <div className="button-row">
          <button onClick={() => setCount(count + 1)}>
            <ChevronUp />
            <span className="visually-hidden">
              Increase slightly
            </span>
          </button>
          <button onClick={() => setCount(count + 10)}>
            <ChevronsUp />
            <span className="visually-hidden">
              Increase a lot
            </span>
          </button>
          <button onClick={() => setCount(initialVal)}>
            <RotateCcw />
            <span className="visually-hidden">Reset</span>
          </button>
          <button
            onClick={() => {
              const nextCount = Math.ceil(
                Math.random() * 100
              );
              setCount(nextCount);
            }}
          >
            <Hash />
            <span className="visually-hidden">
              Set to random value
            </span>
          </button>
          <button onClick={() => setCount(count - 10)}>
            <ChevronsDown />
            <span className="visually-hidden">
              Decrease a lot
            </span>
          </button>
          <button onClick={() => setCount(count - 1)}>
            <ChevronDown />
            <span className="visually-hidden">
              Decrease slightly
            </span>
          </button>
        </div>
      </div>
    </>
  );
}

export default Counter;
```

## Strict Mode check

When a tree is wrapped in root-level `StrictMode`, React performs an extra development-only setup → cleanup → setup cycle for Effects on initial mount. This exposes missing cleanup logic; production does not include the extra check. Write every Effect so that this sequence is indistinguishable from a single setup.
