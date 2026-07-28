# useEffectSkipMount

Source: https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/05.11-use-effect-skip-mount

The `useEffect` hook allows us to listen for changes to one or more variables, and run some sort of side effect when one of them changes.

The `useEffect` hook also runs during the mount process, no matter what the dependency array is. There are plenty of situations where this isn't ideal, and we *don't* want the effect to run after the first render.

In this challenge, you'll create a new custom hook, `useEffectSkipMount`. It should work just like `React.useEffect`, except it should *only* run when the dependencies change, not after the initial render.

## Difficulty

This is a **very hard** problem. Unless you have extensive React experience, you probably won't be able to solve it.

## Rules

- You're not allowed to use any third-party libraries.
- Feel free to google anything you'd like.

## Playground

To help you solve this problem, you've been given an application with two pieces of state:

- count
  
  , incremented by clicking a button.
- name
  
  , a string bound to a controlled input.

The `useEffectSkipMount` custom hook is being used to log any changes to both of these state variables; there are two separate effects. Your mission is to implement this hook so that it behaves just like `useEffect`, but without logging the values during mount.

**Acceptance Criteria:**

- useEffectSkipMount
  
  should behave just like
  
  React.useEffect
  
  , but without running during mount.
- It should work correctly in
  
  Strict Mode.

> ESLint warnings
>
> In my own attempt, I wound up having to disable an ESLint warning. I couldn't come up with a solution otherwise.
>
> You can do it by adding the following comment right above the troublesome line:
>
> ```js
> // eslint-disable-next-line react-hooks/exhaustive-deps
> ```

```html
import React from 'react';

import useEffectSkipMount from './use-effect-skip-mount';

function App() {
  const [count, setCount] = React.useState(1);
  const [name, setName] = React.useState('');

  useEffectSkipMount(() => {
    console.log({ count });
  }, [count]);

  useEffectSkipMount(() => {
    console.log({ name });
  }, [name]);

  return (
    <>
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>
    </>
  );
}

export default App;
```

> Hint
>
> We want our custom `useEffectSkipMount` hook to have the same API as `React.useEffect`. This means that the function parameters should be:
>
> ```js
> function useEffectSkipMount(callback, dependencies) {
>   // ...
> }
> ```
>
> Internally, this function should call `React.useEffect`. The difference is that we only want to call the provided `callback` function if it's not the first render, during mount.

> Hint
>
> We want our internal `useEffect` hook to use the provided `dependencies` array, something like this:
>
> ```js
> React.useEffect(
>   () => {
>     if (/* is not the first render */) {
>       callback();
>     }
>   },
>   [...dependencies]
> );
> ```
>
> Unfortunately, when we do this, we get a lint warning:
>
> React Hook React.useEffect was passed a dependency list that is not an array literal. This means we can't statically verify whether you've passed the correct dependencies.
>
> Unfortunately, I don't really know how to work around this, aside from disabling the lint warning.
>
> We can disable it by adding the following comment:
>
> ```js
> React.useEffect(
>   () => {
>     if (/* is not the first render */) {
>       callback();
>     }
>   },
>   // eslint-disable-next-line react-hooks/exhaustive-deps
>   [...dependencies]
> );
> ```

> Hint
>
> With `useEffect`, we're not supposed to access a value inside the effect unless we add it to the dependency array.
>
> The tricky thing about this challenge is that we have this `callback` parameter. We don't really want to include it in the dependency array, because the function is regenerated on every render:
>
> ```js
> useEffectSkipMount(
>   // This function is the “callback” parameter.
>   // It's regenerated on every render!
>   () => {
>     console.log({ count })
>   },
>   [count]
> );
> ```
>
> But if we don't include it, we're violating the ESLint rule.
>
> Now, we had to disable that rule because of the "opaque" dependency array, but that doesn't give us *carte blanche* to ignore all of the rules! If we omit it from the dependency array, it means that we might be referring to an *older version* of the callback function. This can lead to some really gnarly bugs.
>
> To solve this problem, we'll need to use an advanced technique. I'm not sure if it has a formal name, but I'll call it *ref forwarding*.
>
> It looks like this:
>
> ```js
> function useEffectSkipMount(callback, dependencies) {
>   const callbackRef = React.useRef();
>   callbackRef.current = callback;
>
>   React.useEffect(() => {
>     if (/* is not the first render */) {
>       return;
>     }
>
>     callbackRef.current();
>     // eslint-disable-next-line react-hooks/exhaustive-deps
>   }, dependencies);
> }
> ```
>
> We create a new ref, and on every render, we mutate it to point to the newest version of `callback`. Then, inside the effect, we call `callbackRef.current()`.
>
> As a result, we don't need to add `callback` to the dependency array, but we also don't risk ever having a stale value of the callback function.
>
> We don't cover this technique in the course because it won't be necessary for much longer. The upcoming `useEffectEvent` hook offers a way-less-mindbending solution for this problem. Unfortunately, there's no ETA on its public release.

> Hint
>
> In order to avoid calling the callback on the initial mount, we need to know if the component has finished mounting. We can do this with a ref, and with another effect:
>
> ```js
> const hasMounted = React.useRef(false);
>
> // A brand-new useEffect hook:
> React.useEffect(() => {
>   hasMounted.current = true;
> }, []);
> ```
>
> Then, in the other `useEffect` hook, we can check if `hasMounted` is true. If it's not true, we can bail out early.
>
> This will work in production, but it won't work in development, with Strict Mode. This is because in Strict Mode, the effects always run twice.
>
> Here's a final hint: in addition to the effects running twice in Strict Mode, the *cleanup functions* also run twice.

## My attempt

> Video skipped.

> Attempt code
>

>
> ```jsx
> import React from 'react';
>
> function useEffectSkipMount(callback, dependencies) {
>   const hasMounted = React.useRef(false);
>
>   const callbackRef = React.useRef();
>   callbackRef.current = callback;
>
>   React.useEffect(() => {
>     if (!hasMounted.current) {
>       return;
>     }
>
>     callbackRef.current();
>     // eslint-disable-next-line react-hooks/exhaustive-deps
>   }, dependencies);
>
>   React.useEffect(() => {
>     hasMounted.current = true;
>
>     return () => {
>       hasMounted.current = false;
>     };
>   }, []);
> }
>
> export default useEffectSkipMount;
> ```

---

Phew! This is the final technical interview challenge, and it's a doozy. 😅

If you're looking for more practice, I'd suggest revisiting some of the exercises in the course! Most of them actually function quite well as interview challenges. You can get more practice thinking out loud, pretending that you're solving it for an audience.
