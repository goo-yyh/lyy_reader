# Immutability Revisited

React relies on reference identity to tell whether objects and arrays have changed. Understanding how immutable updates create new references also clarifies render snapshots, effect dependencies, and memoization.

## Reference identity and render snapshots

Suppose a component has a `user` state value initialized to `{ name: 'Ivy' }`. Plain JavaScript allows `user.name = 'Ava'`, but that mutates the object already used by an earlier render. A React update should instead pass a new object to the setter.

The following example records each newly created reference so it can be inspected in the console:

```jsx
import React from 'react';

const INITIAL_STATE = { name: 'Ivy' };
window.stateValues = [INITIAL_STATE];

function App() {
  const [user, setUser] = React.useState(
    INITIAL_STATE
  );

  return (
    <>
      <button
        onClick={() => {
          const nextUser = {
            name: generateNewName(),
          };

          setUser(nextUser);
          window.stateValues.push(nextUser);
        }}
      >
        Edit name
      </button>

      <div>{JSON.stringify(user, null, 2)}</div>
    </>
  );
}

const NAMES = [
  'Kai',
  'Ivy',
  'Ava',
  'Leo',
  'Ada',
  'Mae',
  'Mia',
  'Anna',
  'Cal',
  'Ram',
  'Sri',
  'Sai',
  'Adi',
  'Jay',
  'Ren',
  'Aoi',
  'Ryo',
];

function generateNewName() {
  return NAMES[
    Math.floor(Math.random() * NAMES.length)
  ];
}

export default App;
```

`window.stateValues` is only an observation aid; application code does not need to archive state this way. Each click creates a distinct `nextUser` reference and requests another render.

Two separately created objects remain distinct even when both contain `{ name: 'Ava' }`. Conversely, if a component also has an `items` array and an update changes only `user`, the next render can safely reuse the same `items` reference.

This gives us several practical rules:

- Each render receives a fixed set of props and state values. Event handlers close over the values from the render that created them.
- When an object or array changes, create new references along the path that changed. Unchanged branches can be shared.
- Mutating an object and passing that same reference to a setter can cause React to treat the value as unchanged.
- Effect dependencies, `React.memo`, `useMemo`, and `useCallback` all use reference identity when comparing non-primitive values.
- Once an old render and its values are unreachable, JavaScript's garbage collector can reclaim them.

Immutable updates do not require copying the entire application state. For nested data, copy the containers from the root to the changed value and reuse everything else.

## What is a snapshot?

A render snapshot is a model with two parts:

1. The props and state values read by that render.
2. The React elements returned from those values—the description of the UI.

A snapshot is not necessarily a standalone object that can be found in memory. The term describes a boundary in time. Updating state does not rewrite an earlier render; it asks React to call the component again with the next state and produce another snapshot.

The word *instance* describes a different idea. React preserves a component's state while the same component identity remains at the same position in the rendered tree. This is a conceptual identity managed by React, not a public JavaScript object exposed for function components. One identity can participate in many renders and therefore produce many snapshots.

In short:

- **Component identity** answers “which mounted occurrence in the tree owns this state?”
- **Snapshot** answers “which values did this render see, and which UI did it describe?”

The official [State as a Snapshot](https://react.dev/learn/state-as-a-snapshot) guide demonstrates the same model with event handlers and queued updates.
