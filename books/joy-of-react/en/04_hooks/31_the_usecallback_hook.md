# The useCallback Hook

Alright, so that just about covers `useMemo`… what about `useCallback`?

**Here's the short version:** It solves the same “preserved references” problem as `useMemo`, but for *functions* instead of arrays / objects.

Similar to arrays and objects, functions are compared by *reference*, not by *value*:

```js
const functionOne = function(){ return 5; };
const functionTwo = function(){ return 5; };

console.log(functionOne === functionTwo); // false
```

This means that if we define a function within our components, it'll be re-generated on every single render, producing an identical-but-unique function each time.

Let's look at an example:

Consider a counter with a “Mega Boost” button that increments by a large amount.

The `MegaBoost` component is a pure component, thanks to `React.memo` (you'll find it wrapping around the default export inside `MegaBoost.js`). This component doesn't receive `count` as a prop, **but it re-renders whenever `count` changes!**

The problem here is that we're generating a brand new function on every render. If we render 3 times, we'll create 3 separate `handleMegaBoost` functions, breaking through the `React.memo` force field.

It's the same problem we saw with the `boxes` array in the last lesson, but instead of a twin *array* being passed as a prop, we have a twin *function* being passed as a prop.

Using what we've learned about `useMemo`, we could solve the problem like this:

```js
const handleMegaBoost = React.useMemo(() => {
  return function() {
    setCount((currentValue) => currentValue + 1234);
  }
}, []);
```

Instead of returning an array, we're returning a *function*. This function is then stored in the `handleMegaBoost` variable.

This works… but there's a more conventional way to do this:

```js
const handleMegaBoost = React.useCallback(() => {
  setCount((currentValue) => currentValue + 1234);
}, []);
```

`useCallback` serves the same purpose as `useMemo`, but it is built specifically for functions. React can return the same function reference while its dependencies compare equal with `Object.is`.

Put another way, these two expressions have the same effect:

```js
// This:
React.useCallback(function helloWorld(){}, []);

// ...Is functionally equivalent to this:
React.useMemo(() => function helloWorld(){}, []);
```

These expressions are equivalent; `useCallback` avoids the extra nested function required by `useMemo`.

Like `useMemo`, `useCallback` is a performance optimization rather than a correctness guarantee. It is useful when a stable function reference lets a memoized child skip work or keeps another Hook dependency stable. React Compiler can preserve many function references automatically.

> State-setter callback
>
> In this example, we're using the *alternative syntax* for updating a state variable. If you'd like a refresher on this syntax, check out the [“State-Setter Callback” lesson](../04_hooks/17_state_setter_callback.md).
>
> **Why are we using it here?** Well, let's consider what would happen if we used the standard syntax:
>
> ```jsx
> const handleMegaBoost = React.useCallback(() => {
>   setCount(count + 1234);
>
>   // ⚠️ ESLint warning ⚠️
>   // `count` is missing from the dependency array:
> }, []);
> ```
>
> We're trying to access `count`, but we haven't listed it as a dependency. Like we saw with effects, this means that `count` will grow stale; the `count` variable inside this function will always be equal to `0`, no matter what happens to the real `count` value. This effectively breaks this button.
>
> We can fix this by adding `count` to the dependency array:
>
> ```jsx
> const handleMegaBoost = React.useCallback(() => {
>   setCount(count + 1234);
> }, [count]);
> ```
>
> This works, but it also means that `handleMegaBoost` will be re-generated whenever `count` changes. Which means our `MegaBoost` component will re-render whenever `count` is updated, which is exactly what we wanted to avoid.
>
> The alternative syntax allows us to access the freshest value of the `count` state *without* producing a new function whenever `count` changes. We can have our cake and eat it too.

## When to use it

Most components do not need `useCallback`. Start with clear code, profile a real performance problem, and add memoization at the boundary where reference stability avoids meaningful work. If the code only works because a callback remains cached, fix the underlying state or Effect design instead.
