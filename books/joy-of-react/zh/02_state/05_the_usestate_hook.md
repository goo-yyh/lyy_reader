# `useState` Hook

先看一个常见的最小计数器：点击按钮时，界面中的数字加 1。

这个例子包含了多个新概念，下面逐项拆解。

目标是记录用户点击按钮的次数。像这样会随时间变化的动态值，需要保存在 React state 中。

创建状态变量要使用 `useState` 函数。它接收一个参数作为初始值。这里选择 `0`，因为页面首次加载时，按钮还没有被点击。

`useState` 是一个 **Hook**。Hook 是一类特殊函数，让组件可以接入 React 内部提供的状态、生命周期等能力。后续模块会深入介绍。

`useState` 返回一个包含两项的数组：

1. 状态变量当前的值，这里命名为 `count`。
2. 用于更新状态的函数，这里命名为 `setCount`。

> 数组解构
>
> 如果不熟悉数组解构，`const [count, setCount] = ...` 可能显得很陌生。
>
> 不使用解构时，等价逻辑如下：
>
> ```js
> const countArray = React.useState(0);
>
> const count = countArray[0];
> const setCount = countArray[1];
> ```
>
> 可以在 JavaScript 入门模块的[“数组解构”](../12_javascript_primer/08_array_destructuring.md)章节了解更多。

## 命名约定

解构出的两个变量可以使用任意合法名称。例如，下面的代码同样有效：

```js
const [hello, world] = React.useState(0);
```

不过，React 社区通常遵循“`x`、`setX`”约定：

```js
const [user, setUser] = React.useState();
const [errorMessage, setErrorMessage] = React.useState();
const [flowerBouquet, setFlowerBouquet] = React.useState();
```

第一个变量用正在跟踪的数据命名。第二个变量在同一名称前加 `set`，表明它是用于修改该数据的函数。这类函数也常称为“setter 函数”。

> 是否要单独导入 Hook？
>
> 有些代码会采用另一种写法：
>
> ```jsx
> import React, { useState } from 'react';
>
> function App() {
>   const [num, setNum] = useState(0);
>
>   return (
>     <div>{num}</div>
>   );
> }
> ```
>
> 这里在文件顶部单独导入 `useState`，因此调用时写 `useState(0)`，而不是 `React.useState(0)`。
>
> **两种形式完全等价。** 选择哪一种属于项目风格问题。可以减少导入项，也可以少写几次 `React.`；保持一致即可。

## 初始值

状态变量可以直接接收初始值：

```js
const [count, setCount] = React.useState(1);
console.log(count); // 1
```

也可以传入一个函数。React 会在组件第一次渲染时调用它，计算初始值：

```js
const [count, setCount] = React.useState(() => {
  return 1 + 1;
});

console.log(count); // 2
```

这种函数常称为**初始化函数**。当计算初始值的操作成本较高时，它很有用，例如读取 Local Storage：

```js
const [count, setCount] = React.useState(() => {
  const saved = window.localStorage.getItem('saved-count');
  return saved === null ? 0 : Number(saved);
});
```

Local Storage 可以把字符串保存在用户设备上，并在下次访问时读取。这里显式转换类型，是因为 `getItem` 返回字符串或 `null`，而 `count` 应是数字。

初始化函数的优势是：读取操作发生在状态初始化期间，而不是每次重新渲染都执行。

> 初始化函数必须保持纯粹
>
> 在生产环境中，React 会在这个组件身份挂载并初始化状态时使用该函数，后续重新渲染会忽略它。开发环境的 Strict Mode 可能调用初始化函数两次以暴露意外副作用，并忽略其中一次结果。因此，初始化函数只能计算并返回值，不能修改外部数据。
>
> `window.localStorage` 只存在于浏览器。可能在服务器渲染的代码需要提供服务器安全的初始路径，并在 hydration 后同步浏览器存储；也可以明确把该组件限制为客户端组件。

> 为什么两种写法有区别？
>
> 比较下面两种形式：
>
> ```js
> // Form 1:
> const [count, setCount] = React.useState(
>   window.localStorage.getItem('saved-count')
> );
>
> // Form 2:
> const [count, setCount] = React.useState(() => {
>   return window.localStorage.getItem('saved-count');
> });
> ```
>
> 可以先把 React 放在一边，只考虑普通 JavaScript。
>
> 假设有一个函数：
>
> ```js
> function run() {
>   console.log('Hello');
> }
> ```
>
> 每调用一次 `run`，都会执行一次 `console.log`。调用五次，就会输出五次 `"Hello"`。
>
> 再改成：
>
> ```js
> function run() {
>   const sayHi = () => {
>     console.log('Hello');
>   };
> }
> ```
>
> 此时调用 `run` 不会输出任何内容。它只创建了一个新的 `sayHi` 函数，却没有调用该函数。
>
> 回到第一种 React 写法：
>
> ```js
> function Counter() {
>   const [count, setCount] = React.useState(
>     window.localStorage.getItem('saved-count')
>   );
> }
> ```
>
> 每次渲染 `Counter`，组件函数都会再次执行，因此每次都会调用 `window.localStorage.getItem`，然后把结果传给 `React.useState`。React 虽然只在首次渲染采用这个初始值，但 JavaScript 表达式已经执行了。
>
> 再看初始化函数形式：
>
> ```js
> function Counter() {
>   const [count, setCount] = React.useState(() => {
>     return window.localStorage.getItem('saved-count');
>   });
> }
> ```
>
> 这里创建并传入的是一个函数：
>
> ```js
> () => {
>   return window.localStorage.getItem('saved-count');
> }
> ```
>
> React 在初始化已挂载状态时使用该函数；后续重新渲染中，状态已经存在，React 会忽略它。开发环境的 Strict Mode 可能在初始化检查中调用纯初始化函数两次，但它仍不会在每次重新渲染时执行。
>
> 现阶段不必一次掌握所有细节。核心区别是：直接传表达式会在每次组件函数执行时求值；传初始化函数则把执行时机交给 React，从而只在初始化时进行昂贵计算。
