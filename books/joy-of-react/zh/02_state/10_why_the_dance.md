# 为什么 React 需要这套流程？

与 Svelte 等由编译器驱动的框架相比，React 的状态 API 看起来更啰嗦。理解 React 为什么需要 setter，可以揭示两个重要约束：普通局部变量无法被观察，而且组件函数每次执行都会重新创建自己的局部变量。

先看典型的 React 计数器：

```jsx
function App() {
  const [count, setCount] = React.useState(0);

  return (
    <>
      <p>You've clicked {count} times.</p>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Click me!
      </button>
    </>
  );
}
```

一种很诱人的简化方式，是用局部变量替代 state：

```jsx
function App() {
  let count = 0;

  return (
    <>
      <p>You've clicked {count} times.</p>
      <button
        onClick={() => {
          count = count + 1;
        }}
      >
        Click me!
      </button>
    </>
  );
}
```

代码更短，却无法在 React 中工作。

普通 JavaScript 没有自动“观察”局部变量的机制。把 `count` 从 `0` 重新赋值为 `1`，不会通知 React 发生了变化。

React 只有在触发重新渲染后，才会重新执行组件并生成新快照。由于它无法观察任意变量，自然不知道 `count` 的赋值应该触发渲染。

Svelte 可以让赋值具有响应性，是因为 `.svelte` 组件会经过编译器处理。它的 `<script>` 区域仍然使用 JavaScript，但组件语法和响应式特性会被转换成运行时所需的更新逻辑。现代 Svelte 使用 `$state` rune 等 API 显式表达这类响应性。

假设可以任意改造 React API，也许会设计一个虚构的 `React.reRender()`：

```jsx
import React from 'react';

function App() {
  let count = 0;

  return (
    <>
      <p>You've clicked {count} times.</p>
      <button
        onClick={() => {
          count = count + 1;
          React.reRender();
        }}
      >
        Click me!
      </button>
    </>
  );
}
```

先修改 `count`，再明确要求 React 重新渲染。但即使这个 API 真的存在，代码仍然无法正确记住计数。

离开 React，先看普通 JavaScript：

```js
function helloWorld() {
  let count = 0;
  count = count + 1;
}
```

每次调用 `helloWorld()`，都会创建一个作用域只属于本次调用的 `count`，把它从 0 增加到 1，然后函数结束。

连续调用多次：

```js
function helloWorld() {
  let count = 0;
  count = count + 1;
}

helloWorld();
helloWorld();
helloWorld();
helloWorld();
```

每次调用都会重新把 `count` 初始化为 `0`，再增加到 `1`。它不会记住上一次函数调用中的值。

回到虚构的 React 示例：

```jsx
import React from 'react';

function App() {
  let count = 0;

  return (
    <>
      <p>You've clicked {count} times.</p>
      <button
        onClick={() => {
          count = count + 1;
          React.reRender();
        }}
      >
        Click me!
      </button>
    </>
  );
}
```

React “渲染组件”时会调用组件函数。每次渲染 `App` 都会重新执行函数，再创建一个初始化为 0 的局部变量，因此仍然丢失上一次的值。

真正需要的是把值保存在组件函数之外、由 React 管理的位置。组件渲染时再取回当前值，例如：

```jsx
import React from 'react';

function App() {
  let count = getValueForState({ initialValue: 0 });

  return (
    <>
      <p>You've clicked {count} times.</p>
      <button
        onClick={() => {
          React.reRender(count + 1);
        }}
      >
        Click me!
      </button>
    </>
  );
}
```

**这正是 `useState` Hook 的核心职责。**

再看原始代码：

```jsx
function App() {
  const [count, setCount] = React.useState(0);

  return (
    <>
      <p>You've clicked {count} times.</p>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Click me!
      </button>
    </>
  );
}
```

`useState` 创建的状态值保存在**组件实例**上，而不是组件函数的某一次局部调用中。后续章节会详细解释组件实例。

它返回当前 `count` 和 `setCount`。setter 同时承担两个职责：

1. 把 `count` 的下一个值保存在组件函数之外。
2. 通知 React 安排下一次渲染，就像前面虚构的 `React.reRender()`。

编译器驱动的框架与 React 只是用不同方式暴露这套机制。两者都必须保存响应式数据，并在数据变化时更新界面。
