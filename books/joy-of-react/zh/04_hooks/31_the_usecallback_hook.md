# `useCallback` Hook

`useMemo` 可以解决数组、对象等值的引用稳定性问题。`useCallback` 处理的是同一类问题，只不过它专门用于**函数**。

和数组、对象一样，函数按引用比较，而不是按函数体的内容比较：

```js
const functionOne = function(){ return 5; };
const functionTwo = function(){ return 5; };

console.log(functionOne === functionTwo); // false
```

因此，只要在组件内部声明函数，每次渲染都会创建一个内容相同、引用却全新的函数。

设想一个计数器应用，其中有一个“Mega Boost”按钮，可以一次把计数增加很多。负责渲染这个按钮的 `MegaBoost` 组件已经由 `React.memo` 包装，而且它没有接收 `count`。尽管如此，只要父组件在每次渲染时重新创建 `handleMegaBoost` 并把它作为 prop 传入，`MegaBoost` 仍然会重新渲染。

原因在于：对 `React.memo` 来说，新旧两个回调不是同一个引用。每次渲染生成的 `handleMegaBoost` 都会穿透这层记忆化边界。这和上一节的 `boxes` 数组完全相同，只是这次变化的 prop 是函数。

利用已经学过的 `useMemo`，可以这样解决：

```js
const handleMegaBoost = React.useMemo(() => {
  return function() {
    setCount((currentValue) => currentValue + 1234);
  }
}, []);
```

这里缓存的不是数组，而是一个函数；`useMemo` 的返回值会赋给 `handleMegaBoost`。

这段代码能够工作，但针对函数有一种更直接、更惯用的写法：

```js
const handleMegaBoost = React.useCallback(() => {
  setCount((currentValue) => currentValue + 1234);
}, []);
```

`useCallback` 接收函数本身，并在依赖不变时返回上一次缓存的函数引用。下面两种表达式在功能上等价：

```js
// This:
React.useCallback(function helloWorld(){}, []);

// ...Is functionally equivalent to this:
React.useMemo(() => function helloWorld(){}, []);
```

可以把 `useCallback` 理解为专门面向函数记忆化的便捷语法。它不会调用传入的函数，只会缓存并返回函数引用。

> State Setter 回调
>
> 本例使用了更新 state 的[函数式写法](../04_hooks/17_state_setter_callback.md)。为什么这里格外需要它？先看看直接读取 `count` 会发生什么：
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
> 回调读取了 `count`，却没有把它列为依赖。闭包中的 `count` 因而会停留在创建该函数时的值；在这个例子里，它会一直是 `0`，按钮也就无法正确累加。
>
> 把 `count` 加入依赖数组可以修正逻辑：
>
> ```jsx
> const handleMegaBoost = React.useCallback(() => {
>   setCount(count + 1234);
> }, [count]);
> ```
>
> 但这样一来，每次 `count` 变化都会生成新的 `handleMegaBoost`，`MegaBoost` 也会因为回调 prop 的引用变化而重新渲染，失去本次优化的意义。
>
> `setCount((currentValue) => currentValue + 1234)` 不需要读取当前渲染中的 `count`。React 会把最新值传给 state setter 回调，因此依赖数组可以保持为空，函数引用也可以稳定复用。

和 `useMemo` 一样，`useCallback` 是性能优化工具，而不是保证程序正确性的机制。稳定的函数引用可以帮助记忆化子组件跳过工作，也可以让其他 Hook 的依赖保持稳定。启用 React Compiler 后，编译器还能自动保留许多函数引用。

## 何时使用

大多数组件都不需要 `useCallback`。先保持代码清晰，通过性能分析确认真实瓶颈，再在“引用稳定性确实能避免有意义工作”的边界上加入记忆化。

如果代码只有在某个回调始终被缓存时才能正确运行，应修复底层的 state 或 Effect 设计，而不是依赖 `useCallback` 维持正确性。
