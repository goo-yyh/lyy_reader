# Effect Lint Rules

Suppose we have the following code:

```jsx
function App() {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    console.log(count);
  }, []);

  return (
    <>
      <p>The count is: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </>
  );
}
```

If we try to run this code, we'll get a lint warning from React, telling us we're violating an ESLint rule: `react-hooks/exhaustive-deps`.

## Do not silence the warning first

This is one of the most common rules to trip over, and the internet is full of folks trying to understand how to fix it. Unfortunately, one of the most common solutions is to *disable* the warning, rather than fixing it:

```jsx
React.useEffect(() => {
  console.log(count);
  // eslint-disable-next-line
}, []);
```

This magical incantation will silence the warning, but it doesn't solve the problem!

This rule isn't arbitrary, it's here for a very good reason: if we don't include the `count` state variable in the dependency array, we'll wind up in an *extremely* confusing situation.

Each committed render has its own snapshot and its own `count` binding. Calling `setCount` schedules an update, but React may skip the commit when the next value is equal according to `Object.is`.

By not including `count` in the dependency array, it means that our effect is "frozen in time"; the `console.log(count)` code inside the effect only has access to the *first* `count` variable, the one equal to `0`.

It leads to this bewildering situation, when the state changes:

```jsx
function App() {
  // This `count` is equal to 3:
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
  // This `count` is equal to 0:
    console.log(count);
  }, []);

  return (
    <>
      {/* this `count` is equal to 3: */}
      <p>The count is: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </>
  );
}
```

Our effect has gotten out-of-sync with the rest of the code, and it means that we're seeing multiple versions of the state at the same time. This hurts my brain.

## Make dependencies describe the real data flow

To fix it, we need to add `count` to the dependency array:

```jsx
React.useEffect(() => {
  console.log(count);
}, [count]);
```

This means that the Effect will re-run after a commit where `count` changed, keeping it synchronized with the committed state.

The accompanying memory visualization begins with a render snapshot containing `count: 0`. Each call to `setCount` creates a new render snapshot with its own `count` binding.

> Workarounds?
>
> In rare cases, we need to access the freshest “version” of a state variable inside an effect, but we *don't* want the effect to re-run whenever that variable changes.
>
> We'll see how to tackle this situation later in this module, when we talk more about [stale values](../04_hooks/16_stale_values.md).
