# 获取同步效果

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/07.04-async-await

假设我们想在挂载上获取一些数据,我们不想使用SWR. 我们做一个 `fetch` 请求 a `useEffect` 钩子.

使用 [async/await syntax 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/15-async-await),大多数开发者会尝试做这样的事情:

```jsx
React.useEffect(async () => {
  const response = await fetch(ENDPOINT);
  const json = await response.json();

  setTemperature(json.temperature);
}, []);
```

为了使用 `await` 关键词,我们需要在 `async` 函数。 这似乎是合乎逻辑的,我们做 我们的效果召回ASync, 但不幸的是, 它没有工作:

除了加密错误信息外,我们还看到控制台中的下列警告:

警告:除用于清理的功能外,使用效果不得还原任何东西。

看起来你写了使用效果(sync () QQ...) 或者还了承诺。 反之,在效果中写出主动函数并立即调用.

我们不允许做 效果回调Aync。 相反,我们需要创造 *another* 函数在效果内。 我通常是这样解决这个问题的:

```jsx
React.useEffect(() => {
  // Create an async function within our effect:
  async function runEffect() {
    const response = await fetch(ENDPOINT);
    const json = await response.json();

    setTemperature(json.temperature);
  }

  // Immediately call this function to run the effect:
  runEffect();
}, []);
```

基本上,我们把所有的效应逻辑都移到这个协同函数中. 我喜欢用一个普通的名字,比如 `runEffect` 而不是像一个特定的名字一样 `fetchTemperature`说清楚我们要搬家了 *everything* 与此函数的效果有关。

如果我们的效果有清理功能,该清理功能应该 *not* 列入我们 `runEffect` 函数 :

```js
React.useEffect(() => {
  async function runEffect() {
    // ... Effect logic here
  }

  runEffect();

  return () => {
    //  ... Cleanup logic here
  }
}, []);
```

**To be clear:** 当我们使用像SWR这样的数据比对库时,我们根本不会遇到这个问题. 这是这些工具为我们解决的许多问题之一!

但我还是想报道一下,因为不是每个人都使用数据对比的图书馆。 即使你这样做, 仍然可能有一些案件 你想 `await` 某种与数据获取无关的同步操作。

> 为何不允许自动回调
>
> 创造并立即援引一个星系功能可能显得很傻. 为什么不允许我们直接通过 自动函数到 `useEffect`??
>
> 首先要理解的是 合成功能 *always return a promise.*
>
> 例如:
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
> 这个 `quickExample` 函数不 *actually* 返回数字 `5`。它返回了一个承诺: *resolves to `5`*。这对所有的同步函数都是如此,即使没有 `await` 任何东西。
>
> 这很重要,因为 React 希望我们回来 *cleanup function*答应我!
>
> 考虑这样的效果:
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
> 何时 React 运行我们的效果, 我们交给它清理功能。 React 当依赖关系发生变化时,当组件卸载时,将引用此清理函数。
>
> 现在,让我们假设我们有一些 同步工作为此:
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
> 何时 React 运行 *this* 效果,它没有得到清理功能,它得到一个承诺.
>
> 如果组件在长期运行过程中卸载, 会发生什么 ? React 不能做任何清理,因为我们还没有交接 React 清理功能!
>
> 为了避免这种黏糊糊的情况 React 团队决定 效果回调 *can't* 成为同步函数。 它会打开太多的罐子虫。
>
> 相反,我们可以将我们的同步逻辑包成一个同步函数. 那边 React 立即接收清理函数 :
>
> ```js
> React.useEffect(() => {
>   async function runEffect() {
>     /* Async stuff */
>   }
>   runEffect();
>
>   // Cleanup function is returned right away:
>   return () => {
>     /* Cleanup stuff */
>   };
> });
> ```
