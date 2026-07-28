# The useCallback Hook

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/08.04-use-callback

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

This sandbox depicts a typical counter application, but with a special “Mega Boost” button. This button increases the count by a large amount, in case you're in a hurry and don't want to click the standard button a bunch of times.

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

`useCallback` serves the same purpose as `useMemo`, but it's built specifically for functions. We hand it a function directly, and it memoizes that function, threading it between renders.

Put another way, these two expressions have the same effect:

```js
// This:
React.useCallback(function helloWorld(){}, []);

// ...Is functionally equivalent to this:
React.useMemo(() => function helloWorld(){}, []);
```

Essentially, `useCallback` is syntactic sugar?. It exists purely to make our lives a bit nicer when trying to memoize callback functions.

> State-setter callback
>
> In this example, we're using the *alternative syntax* for updating a state variable. If you'd like a refresher on this syntax, check out the [“State-Setter Callback” lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.08.B-state-setter-callback).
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

## This stuff is hard!

When learning React, a lot of developers struggle to get comfortable with `useMemo` and `useCallback`. It's tough!

But here's the good news: **you can build complex, production-ready apps without using either of these hooks!**

These hooks are intended for advanced developers to optimize their applications, but React is already pretty fast out-of-the-box, and the devices that people use continue to get faster and faster.

If you've been struggling with the ideas in these “memoization” lessons, I'd encourage you to set them aside and continue on with the course. You can come back in a few months, when you're more comfortable with React.

In other words, these lessons shouldn't be "blocking". Feel free to move on for now!
