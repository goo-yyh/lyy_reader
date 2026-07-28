# 异步 Effect 的常见陷阱

假设我们不使用 SWR，而是要在组件挂载时直接通过 `useEffect` 获取数据。

熟悉 [async/await](../12_javascript_primer/18_async_await.md) 后，很多人会自然地写出下面的代码：

```jsx
React.useEffect(async () => {
  const response = await fetch(ENDPOINT);
  const json = await response.json();

  setTemperature(json.temperature);
}, []);
```

`await` 必须位于 `async` 函数内部，因此把 Effect 回调标记为 `async` 看起来很合理，但 React 不允许这样做。控制台会给出类似下面的警告：

> Warning: useEffect must not return anything besides a function, which is used for clean-up.
>
> It looks like you wrote useEffect(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately.

正确做法是在 Effect 内部声明并调用异步函数，让 Effect 回调本身保持同步，并立即返回清理函数。直接在 Effect 中请求数据时，还要取消请求或忽略过期结果，避免已经清理的 Effect 在稍后继续更新 state：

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

`AbortController` 会终止浏览器不再需要的请求；`ignore` 则提供第二层保护：即便底层异步操作无法取消，过期结果也不能再更新 state。这个结构也能正确应对 Strict Mode 在开发环境中额外执行的一轮 setup → cleanup → setup。

核心原则是：把异步部分放进内部函数，Effect 本身仍然同步返回清理函数。

如果 Effect 需要清理逻辑，不要把清理函数放进 `runEffect`。它必须由 Effect 回调直接返回：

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

在生产项目中，框架的数据加载机制或专门的数据请求库通常能更完整地处理缓存、请求去重、服务端渲染、重试和竞态。选择直接在 Effect 中请求数据，就要由应用代码自行承担这些职责。

不过，这个模式仍然值得掌握：并非所有项目都会使用数据请求库，而且 Effect 中也可能需要等待与取数无关的异步操作。

> 为什么 Effect 回调不能是 async 函数？
>
> 在 Effect 内部声明并立即调用异步函数看起来有些绕。理解限制的关键在于：**async 函数永远返回 Promise。**
>
> 例如：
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
> `quickExample` 并没有直接返回数字 `5`，而是返回一个最终兑现为 `5` 的 Promise。即使函数内部没有任何 `await`，规则也不会改变。
>
> React 期望 Effect 回调返回的是**清理函数**，而不是 Promise。看看一个普通的 Effect：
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
> React 运行 Effect 后会立刻拿到清理函数，并在依赖变化或组件卸载时调用它。
>
> 如果把 Effect 回调改成 async，即使代码最终 `return` 了一个函数，调用方立即拿到的仍然只是 Promise：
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
> 如果长任务尚未完成，组件就已经卸载，React 手里没有可调用的清理函数，无法及时释放资源。
>
> 因此，应把异步逻辑包在内部函数中，让 React 立即获得清理函数：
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
