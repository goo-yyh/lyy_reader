# Context Syntax

Suppose an application stores a `favouriteColor` in state and needs to make it available to deeply nested components.

There are two steps: **provide** a value and **read** it.

## Step 1: Create and provide a context

Create contexts outside component functions, usually in a dedicated module:

```jsx
// favourite-color-context.js
import { createContext } from 'react';

export const FavouriteColorContext = createContext(null);
```

The argument to `createContext` is a static fallback used only when no matching provider exists above the reader. If there is no meaningful fallback, use `null` and validate it in a custom Hook or consumer.

In React 19, the context object itself acts as the provider:

```jsx
// App.js
import { useState } from 'react';

import Home from './Home';
import { FavouriteColorContext } from './favourite-color-context';

function App() {
  const [favouriteColor, setFavouriteColor] =
    useState('#EBDEFB');

  return (
    <FavouriteColorContext value={favouriteColor}>
      <Home />
    </FavouriteColorContext>
  );
}

export default App;
```

Every descendant of `<FavouriteColorContext>` can now read its `value`. If providers are nested, a reader receives the value from the closest matching provider.

> React 18 compatibility
>
> Before React 19, providers use the `.Provider` property:
>
> ```jsx
> <FavouriteColorContext.Provider value={favouriteColor}>
>   <Home />
> </FavouriteColorContext.Provider>
> ```
>
> This form still works in React 19, but new React 19 code can use the shorter `<FavouriteColorContext>` form.

## Step 2: Read the value

Use `useContext` to read and subscribe to a context:

```jsx
import { useContext } from 'react';

import { FavouriteColorContext } from './favourite-color-context';

function Sidebar() {
  const favouriteColor = useContext(FavouriteColorContext);

  return (
    <aside style={{ backgroundColor: favouriteColor }}>
      Sidebar
    </aside>
  );
}
```

`useContext` returns the current value from the closest matching provider. When that value changes, React schedules a render for components that read the context.

React 19 also allows the `use` API to read a context:

```jsx
import { use } from 'react';

function Sidebar() {
  const favouriteColor = use(FavouriteColorContext);
}
```

Unlike Hooks such as `useContext`, `use` may be called inside conditions and after early returns. `useContext` remains the straightforward choice when the context is always read at the top level. See the official [`use` reference](https://react.dev/reference/react/use).

## Updating a value through Context

Context does not own state. It transports whatever value a provider receives. To let descendants update a value, keep the state in an ancestor and provide both the state and an update function:

```jsx
// App.js
import { useState } from 'react';

import Home from './Home';
import { FavouriteColorContext } from './favourite-color-context';

function App() {
  const [favouriteColor, setFavouriteColor] =
    useState('#EBDEFB');

  const value = {
    favouriteColor,
    setFavouriteColor,
  };

  return (
    <FavouriteColorContext value={value}>
      <Home />
    </FavouriteColorContext>
  );
}

export default App;
```

A descendant can read both fields:

```jsx
import { useContext } from 'react';

import { FavouriteColorContext } from './favourite-color-context';

function ColorPicker() {
  const context = useContext(FavouriteColorContext);

  if (context === null) {
    throw new Error(
      'ColorPicker must be rendered inside FavouriteColorContext'
    );
  }

  const {
    favouriteColor,
    setFavouriteColor,
  } = context;

  return (
    <input
      aria-label="Favourite color"
      type="color"
      value={favouriteColor}
      onChange={(event) => {
        setFavouriteColor(event.target.value);
      }}
    />
  );
}
```

The basic sequence is:

1. Create a context with `createContext(defaultValue)`.
2. Render the context provider above every consumer and pass a `value`.
3. Read the value with `useContext` or, when conditional reading is useful, React 19's `use`.
4. Keep changing data in state; Context only distributes the current state and actions.

## When to use Context

Context is a good fit for a value that is needed across a meaningful subtree, such as:

- the current user or permissions;
- theme, locale, or text direction;
- shared state for a compound component;
- routing or form state managed by a library.

Prefer props when the relationship is local and explicit. Passing a prop through one component is not a problem by itself. Consider Context when repeated forwarding obscures component responsibilities or makes structural changes unnecessarily expensive.

Also avoid one enormous “everything context”. A context update reaches every component that reads that context. Separate unrelated concerns so dependencies and update boundaries remain clear.
