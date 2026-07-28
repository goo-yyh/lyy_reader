# More Exercises

## Interval counter

In the example below, we want a counter to advance roughly once per second after the component mounts:

Unfortunately, our attempted solution appears to have a bug: it stops counting at 1. 🤔

Your mission is to fix the bug, so that the number keeps incrementing past 1.

**Acceptance Criteria:**

- The counter should continue past 1 and advance about once per second.
- There should be no lint warnings, and no eslint-disable comments.

## Solution

> There are two valid solutions to this problem.
>
> **Solution 1: Callback**
>
> ```jsx
> import React from 'react';
>
> function Timer() {
>   const [count, setCount] = React.useState(0);
>
>   React.useEffect(() => {
>     const intervalId = window.setInterval(() => {
>       setCount((currentCount) => currentCount + 1);
>     }, 1000);
>
>     return () => {
>       window.clearInterval(intervalId);
>     };
>   }, []);
>
>   return (
>     <div className="timer">
>       <h1>Seconds since load:</h1>
>       <p>{count}</p>
>     </div>
>   );
> }
>
> export default Timer;
> ```

The setter has a stable identity and does not belong in the dependency array. Its updater receives the pending value, so the interval callback does not need to capture `count`.

> **Solution 2: Dependency + timeout**
>
> ```jsx
> import React from 'react';
>
> function Timer() {
>   const [count, setCount] = React.useState(0);
>
>   React.useEffect(() => {
>     const timeoutId = window.setTimeout(() => {
>       setCount(count + 1);
>     }, 1000);
>
>     return () => {
>       window.clearTimeout(timeoutId);
>     };
>   }, [count]);
>
>   return (
>     <div className="timer">
>       <h1>Seconds since load:</h1>
>       <p>{count}</p>
>     </div>
>   );
> }
>
> export default Timer;
> ```

Here `count` is a real dependency. After a timeout produces a new state value, the next commit clears the old timeout and schedules another one from the latest snapshot.

Both solutions are safe under the extra Strict Mode setup check because every timer has symmetrical cleanup. The interval plus updater is usually the more direct form for fixed-period increments.

These examples count completed timer callbacks; they are useful for learning updater functions and dependencies, but they are not precise clocks. Browsers may delay or throttle timers in background tabs, and a busy main thread can make callbacks late. When real elapsed time matters, save a start timestamp and derive the displayed duration from the difference between the current time and that timestamp; use the timer only to schedule screen updates.
