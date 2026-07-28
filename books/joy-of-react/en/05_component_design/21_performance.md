# Context and Performance

`React.memo` can skip some renders caused by a parent, but it does not block Context updates:

```jsx
import {
  memo,
  useContext,
} from 'react';

import {
  FavouriteColorContext,
} from './FavouriteColorProvider';

const Sidebar = memo(function Sidebar() {
  const {
    favouriteColor,
  } = useContext(FavouriteColorContext);

  return (
    <aside style={{ backgroundColor: favouriteColor }}>
      Sidebar
    </aside>
  );
});

export default Sidebar;
```

When the closest provider receives a different `value`, React schedules renders for components that read that context. Previous and next context values are compared with `Object.is`. `memo` cannot make a consumer ignore a fresh context value.

A memoized component can therefore render when:

- its own state changes;
- one of its props compares different;
- a context it reads receives a different value;
- React needs to render it for another implementation reason.

Memoization is a performance optimization, never a correctness requirement.

## The object-identity trap

Context values often bundle state and actions in an object:

```jsx
export const FavouriteColorContext =
  createContext(null);

function FavouriteColorProvider({ children }) {
  const [favouriteColor, setFavouriteColor] =
    useState('#EBDEFB');

  return (
    <FavouriteColorContext
      value={{
        favouriteColor,
        setFavouriteColor,
      }}
    >
      {children}
    </FavouriteColorContext>
  );
}
```

Every render creates a new object literal. Even if `favouriteColor` is unchanged and the setter is stable, `Object.is(previousValue, nextValue)` is `false` because the object references differ.

This matters when the provider re-renders for an unrelated reason. Every consumer sees a new context value and renders again.

## Exercise: stabilize the context value

The following application keeps an unrelated `count` in `App`. `ColorPicker` logs whenever it renders.

### Acceptance criteria

- Clicking the count button must update the displayed count.
- Clicking the count button should not render `ColorPicker`.
- Changing the color should render `ColorPicker` with the new value.
- The context consumer must fail clearly when used outside its provider.

### Starting point

```jsx
// FavouriteColorProvider.js
import {
  createContext,
  useContext,
  useState,
} from 'react';

export const FavouriteColorContext =
  createContext(null);

export function FavouriteColorProvider({
  children,
}) {
  const [favouriteColor, setFavouriteColor] =
    useState('#EBDEFB');

  const value = {
    favouriteColor,
    setFavouriteColor,
  };

  return (
    <FavouriteColorContext value={value}>
      {children}
    </FavouriteColorContext>
  );
}

export function useFavouriteColor() {
  const context = useContext(
    FavouriteColorContext
  );

  if (context === null) {
    throw new Error(
      'useFavouriteColor must be used inside FavouriteColorProvider'
    );
  }

  return context;
}
```

```jsx
// App.js
import {
  useState,
} from 'react';

import {
  FavouriteColorProvider,
} from './FavouriteColorProvider';
import ColorPicker from './ColorPicker';

function App() {
  const [count, setCount] = useState(0);

  return (
    <FavouriteColorProvider>
      <button
        type="button"
        onClick={() => {
          setCount((current) => current + 1);
        }}
      >
        Count: {count}
      </button>
      <ColorPicker />
    </FavouriteColorProvider>
  );
}

export default App;
```

```jsx
// ColorPicker.js
import {
  memo,
  useId,
} from 'react';

import {
  useFavouriteColor,
} from './FavouriteColorProvider';

const ColorPicker = memo(function ColorPicker() {
  console.info('ColorPicker rendered');

  const id = useId();
  const {
    favouriteColor,
    setFavouriteColor,
  } = useFavouriteColor();

  return (
    <label htmlFor={id}>
      Favourite color
      <input
        id={id}
        type="color"
        value={favouriteColor}
        onChange={(event) => {
          setFavouriteColor(event.target.value);
        }}
      />
    </label>
  );
});

export default ColorPicker;
```

### Solution

Memoize the object passed as the context value:

```jsx
// FavouriteColorProvider.js
import {
  createContext,
  useContext,
  useMemo,
  useState,
} from 'react';

export const FavouriteColorContext =
  createContext(null);

export function FavouriteColorProvider({
  children,
}) {
  const [favouriteColor, setFavouriteColor] =
    useState('#EBDEFB');

  const value = useMemo(() => {
    return {
      favouriteColor,
      setFavouriteColor,
    };
  }, [favouriteColor]);

  return (
    <FavouriteColorContext value={value}>
      {children}
    </FavouriteColorContext>
  );
}

export function useFavouriteColor() {
  const context = useContext(
    FavouriteColorContext
  );

  if (context === null) {
    throw new Error(
      'useFavouriteColor must be used inside FavouriteColorProvider'
    );
  }

  return context;
}
```

`setFavouriteColor` has a stable identity, so `favouriteColor` is the only changing dependency. An unrelated parent render can now reuse the same `value` reference. Because `ColorPicker` is memoized and its context value is unchanged, it can skip that parent-driven render.

When `favouriteColor` changes, `useMemo` returns a new object. The context update reaches `ColorPicker`, as it should.

## Do not turn this into a universal rule

“Always memoize every Context object” is too broad:

- If the provider only renders when the context state changes, memoizing the object may not avoid anything.
- Small consumer trees may be cheaper to render than the extra memoization is to maintain.
- React Compiler can automatically preserve many values and component results.
- `useMemo` is a performance optimization whose cache React may discard; code must remain correct without it.

Use a stable context value when profiling or architecture shows that unrelated provider renders are causing meaningful consumer work.

## Why memoizing the provider is different

Wrapping the provider component in `memo` does not replace stabilizing its `value`:

```jsx
export default memo(FavouriteColorProvider);
```

`memo` compares the provider component's props. In this example, `children` contains React element objects created again whenever `App` renders, so the `children` prop changes and the provider still renders.

Memoizing a provider can help when **all** of its props are stable, but it targets parent-driven provider renders. Memoizing the `value` targets the subscription boundary that Context consumers observe. These are different optimizations.

Often the best fix is structural:

- move the provider above the component with unrelated state;
- push unrelated state down;
- pass stable children from a parent that does not re-render;
- split a broad context into narrower state and action contexts.

Choose the smallest boundary that removes measured work while keeping the data flow clear.
