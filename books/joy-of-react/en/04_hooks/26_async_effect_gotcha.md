# Async Effect Gotcha

Suppose we want to fetch some data on mount, and we don't want to use SWR. We'll make a `fetch` request inside a `useEffect` hook.

Using the [async/await syntax 👀](../12_javascript_primer/18_async_await.md), most developers would try to do something like this:

```jsx
React.useEffect(async () => {
  const response = await fetch(ENDPOINT);
  const json = await response.json();

  setTemperature(json.temperature);
}, []);
```

In order to use the `await` keyword, we need to be within an `async` function. It seems logical that we'd make our effect callback async, but unfortunately, it doesn't work:

In addition to the cryptic error message, we also see the following warning in the console:

Warning: useEffect must not return anything besides a function, which is used for clean-up.

It looks like you wrote useEffect(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately.

We're not allowed to make the effect callback async. Instead, create an async function inside the effect, invoke it, and return cleanup synchronously. A direct fetch also needs cancellation or an ignore guard so that a stale request cannot update state after its effect has been cleaned up:

```jsx
React.useEffect(() => {
  const controller = new AbortController();
  let ignore = false;

  async function runEffect() {
    try {
      const response = await fetch(ENDPOINT, {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      const json = await response.json();

      if (!ignore) {
        setTemperature(json.temperature);
      }
    } catch (error) {
      if (error.name !== 'AbortError' && !ignore) {
        setError(error);
      }
    }
  }

  void runEffect();

  return () => {
    ignore = true;
    controller.abort();
  };
}, []);
```

The `AbortController` stops work the browser no longer needs, while `ignore` prevents a late response from updating state even if the underlying async operation cannot be cancelled. This also makes the code safe when Strict Mode runs an extra development-only setup and cleanup cycle.

Essentially, we move the asynchronous part of our effect into an inner function. The effect itself still returns its cleanup function immediately.

If our effect has a cleanup function, that cleanup function should *not* be included in our `runEffect` function:

```js
React.useEffect(() => {
  let ignore = false;

  async function runEffect() {
    // ... asynchronous effect logic
  }

  void runEffect();

  return () => {
    ignore = true;
    // ... cancel subscriptions or requests here
  };
}, []);
```

For production data fetching, a framework loader or data-fetching library can handle caching, request deduplication, server rendering, retries, and race conditions more comprehensively. If you fetch directly in an effect, these concerns are still your responsibility.

But I wanted to cover this anyway because not everyone uses data-fetching libraries. And even if you do, there may still be cases where you want to `await` some sort of async operation unrelated to data fetching.

> Why async effect callbacks aren't allowed
>
> It might seem silly to create and immediately invoke an async function. Why aren't we allowed to pass an async function directly to `useEffect`??
>
> The first thing to understand about async functions is that they *always return a promise.*
>
> For example:
>
> ```js
> async function quickExample() {
>   return 5;
> }
>
> const result = quickExample();
> console.log(result); // Promise
> ```
>
> This `quickExample` function doesn't *actually* return the number `5`. It returns a promise that *resolves to `5`*. This is true for all async functions, even ones that don't `await` anything.
>
> This is important because React expects us to return a *cleanup function*, not a promise!
>
> Consider an effect like this:
>
> ```js
> React.useEffect(() => {
>   // Effect logic: start an interval
>   const intervalId = window.setInterval(() => {}, 1000);
>
>   // Cleanup logic: stop the interval:
>   return () => {
>     window.clearInterval(intervalId);
>   };
> }, []);
> ```
>
> When React runs our effect, we hand it a cleanup function. React will invoke this cleanup function when the dependencies change, and when the component unmounts.
>
> Now let's suppose we have some async work to do in this effect:
>
> ```js
> React.useEffect(async () => {
>   const intervalId = window.setInterval(() => {}, 1000);
>
>   await someLongRunningProcess();
>
>   // Even though we're returning a function, it'll actually
>   // return a *promise* that resolves to a function:
>   return () => {
>     window.clearInterval(intervalId);
>   };
> });
> ```
>
> When React runs *this* effect, it doesn't receive a cleanup function, it receives a promise.
>
> What happens if the component unmounts while that long-running process is running? React can't do any cleanup, because we haven't yet handed React the cleanup function!
>
> To avoid sticky situations like this, the React team decided that effect callbacks *can't* be async functions. It would open too many cans of worms.
>
> Instead, we can wrap our async logic up in an async function. That way, React receives the cleanup function immediately:
>
> ```js
> React.useEffect(() => {
>   async function runEffect() {
>     /* Async stuff */
>   }
>   void runEffect();
>
>   // Cleanup function is returned right away:
>   return () => {
>     /* Cleanup stuff */
>   };
> });
> ```
