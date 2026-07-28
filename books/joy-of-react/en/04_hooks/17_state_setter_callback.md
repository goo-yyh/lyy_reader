# State Updater Functions

In the previous lesson, we learned about a new way to set React state. It's an important concept, something we'll be using in the lessons and modules ahead, and so I wanted to cover it in more depth.

## Setting a direct value

So far in this course, we've been updating state by calling the state-setter function with a new value:

```js
const [count, setCount] = React.useState(0);

// sets `count` to `100`
setCount(100);
```

## Calculating from pending state

There is another form for state updates. We can pass an *updater function*, and React will invoke it while processing the update queue:

```jsx
const [count, setCount] = React.useState(0);

// sets `count` to `100`:
setCount(() => {
  return 100;
});
```

Whatever we return from this function becomes the new value for the state, as if we had passed that value directly.

This is useful because **React provides the pending state value:**

```jsx
const [count, setCount] = React.useState(0);

setCount((currentCount) => {
  return currentCount + 1;
});
```

In most cases, this isn't necessary, since we already have access to the `count` variable. But, when working with effects, it becomes possible for us to lose access to the *freshest version* of a state variable.

## Avoiding old snapshots in long-lived callbacks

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

This Effect runs after the initial commit and does not re-run for `isPlaying`, since we've specified an empty dependency array. The listener therefore closes over the `isPlaying` binding from the first render.

Each render is a snapshot in time. We're creating a constant, `isPlaying`, and initializing it to `false`. The underlying state variable may change, but that change will only be reflected in *future* snapshots. And since our effect doesn't have any dependencies, the effect will not re-run when that happens.

Instead of reading that stale binding, we give React an updater. React applies queued updaters in order and passes each one the pending result of the previous update.

## When to use the callback syntax

Use an updater whenever the next state is calculated from the pending previous state:

```jsx
setCount((pendingCount) => pendingCount + 1);
```

This remains correct when React batches several updates, when the update runs from a long-lived callback, and when the setter is passed to a child without the current value.

Use a direct value when the next state does not depend on the previous one:

```jsx
setStatus('complete');
```

Updater functions solve one specific problem: calculating a next value from pending state. They do not remove the need to declare Effect dependencies or fix every stale closure. Choose the form that expresses the data dependency accurately rather than waiting for a bug to reveal it.
