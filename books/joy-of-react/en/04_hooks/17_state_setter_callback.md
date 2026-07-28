# State-Setter Callback

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.08.B-state-setter-callback

In the previous lesson, we learned about a new way to set React state. It's an important concept, something we'll be using in the lessons and modules ahead, and so I wanted to cover it in more depth.

So far in this course, we've been updating state by calling the state-setter function with a new value:

```js
const [count, setCount] = React.useState(0);

// sets `count` to `100`
setCount(100);
```

There is an *alternative syntax* for state updates. If we want, we can pass a *callback*, and React will invoke that function for us:

```jsx
const [count, setCount] = React.useState(0);

// sets `count` to `100`:
setCount(() => {
  return 100;
});
```

Whatever we return from this function becomes the new value for the state, as if we had passed that value directly.

This is useful because **React provides the current value:**

```jsx
const [count, setCount] = React.useState(0);

setCount((currentCount) => {
  return currentCount + 1;
});
```

In most cases, this isn't necessary, since we already have access to the `count` variable. But, when working with effects, it becomes possible for us to lose access to the *freshest version* of a state variable.

In the previous lesson, we saw an example of how this alternative syntax can be useful:

```jsx
const [isPlaying, setIsPlaying] = React.useState(false);

React.useEffect(() => {
  function handleKeyDown(event) {
    if (event.code === 'Space') {
      // Grab the *current value* of `isPlaying` from React:
      setIsPlaying((currentIsPlaying) => {
        return !currentIsPlaying;
      });
    }
  }

  window.addEventListener('keydown', handleKeyDown);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };

  // No dependency on `isPlaying`!
}, []);
```

This effect only runs after the very first render, since we've specified an empty dependency array. This means that within the effect, `isPlaying` will always be equal to `false`.

Each render is a snapshot in time. We're creating a constant, `isPlaying`, and initializing it to `false`. The underlying state variable may change, but that change will only be reflected in *future* snapshots. And since our effect doesn't have any dependencies, the effect will not re-run when that happens.

And so, instead of trying to read the `isPlaying` constant created in the first render, we instead give React a callback function, and React invokes that function for us, passing in the current value of the state variable.

**I recognize that this is confusing as heck 😅.** This is one of the trickiest concepts in React. It's 100% OK if it doesn't quite make sense to you yet. I promise it'll start to click as you get more practice with React.

### When to use the callback syntax

Most of the time, we don't need to use the callback syntax. The main use case for this syntax, in my opinion, is to avoid the “stale values” issue we saw in the previous lesson.

Stale values aren't *strictly* a `useEffect` thing; we can also run into these sorts of issues when using `useMemo` and `useCallback`, discussed later in this module, and also when doing asynchronous work (eg. fetching data), discussed in the next module.

Occasionally, it can be more convenient to use the callback syntax. For example, if we're passing the state-setter function as a prop to a child component, we can use the callback syntax to modify the current value without also having to pass that value through props.

> Why not *always* use the callback syntax?
>
> You might be wondering: is there ever a reason *not* to use the callback syntax? Why not use it in *every* situation?
>
> For example:
>
> ```jsx
> function Counter() {
>   const [count, setCount] = React.useState(0);
>
>   return (
>     <button
>       onClick={() => {
>         setCount((currentCount) => currentCount + 1);
>       }}
>     >
>       {count}
>     </button>
>   );
> }
> ```
>
> This is a typical “counter” app. There are no effects, no asynchronous code. There's no way for the state to grow stale. But the alternative "callback" syntax still works just fine.
>
> **Even though it works, I don't suggest doing this.** At least, not for now.
>
> In order to *truly* become comfortable with React, we need to build an intuition for how effects and renders are connected, and the callback syntax can be a bit of a crutch. If we always use the callback syntax, it'll take us a lot longer to build that intuition!
>
> Unfortunately, the callback syntax isn't a silver bullet. Even if you use it all the time, you'll still occasionally run into situations where stale values cause issues. And so it's important to build that intuition, so that you can handle these situations as they come up!
>
> **Here's what I suggest:** use the default non-callback form by default. When you run into bugs, you can try the callback syntax to see if it helps. If it *does*, spend a few moments seeing if you can understand *why*. The more practice you get, the quicker it'll start making sense.
