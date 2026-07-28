# 排队的状态更新

下面来看第一个常见的状态陷阱。

考虑一段计数器代码：用户第一次点击按钮时，开发者控制台会输出什么值？

答案是 `0`，而不是直觉中的 `1`。状态初始值是 `0`，点击时虽然请求把它增加为 `1`，但当前事件处理函数读到的仍是本次渲染中的旧值。

关键在于：**状态 setter 不会立即修改当前渲染中的变量。**

调用 `setCount` 是向 React 提交更新请求。React 会先完成当前操作（这里是点击事件），再应用更新并触发下一次渲染。

最重要的规则是：**状态更新会影响未来某次渲染，不会修改发起更新的这次渲染中的 JavaScript 变量。**

如果当前处理函数也需要使用新值，可以先把它计算出来：

```jsx
function App() {
  const [count, setCount] = React.useState(0);

  return (
    <>
      <p>
        You've clicked {count} times.
      </p>
      <button
        onClick={() => {
          const nextCount = count + 1;
          setCount(nextCount);

          console.log(nextCount)
        }}
      >
        Click me!
      </button>
    </>
  );
}
```

与其直接写 `setCount(count + 1)`，这里先把结果保存为 `nextCount`。然后既可以把它传给 `setCount`，也可以在当前 `onClick` 处理函数的其他位置使用。

`nextCount`、`nextUser` 这样的命名能表达“下一次渲染将采用的值”。这不是语法要求，但有助于区分当前快照与计划中的新状态。

## 为什么要这样设计？

状态更新的延迟是常见困惑来源。React 为什么不在调用 setter 时立即修改状态？

原因之一是：React 需要把同一操作中的多项更新合并处理。

考虑包含多个状态变量的组件：

```jsx
import React from 'react';

function App() {
  const [user, setUser] = React.useState({ name: 'Alyssa' });
  const [status, setStatus] = React.useState('ready');
  const [confirmationMessage, setConfirmationMessage] = React.useState();

  if (!user) {
    return <p>{confirmationMessage}</p>;
  }

  return (
    <button
      onClick={() => {
        setUser(null);
        setStatus('initial');
        setConfirmationMessage("You have been logged out.");
      }}
    >
      Log Out
    </button>
  );
}

export default App;
```

用户点击“Log Out”后：

1. `setUser` 请求把 `user` 改为 `null`。
2. `setStatus` 又把 `status` 的新值加入更新队列。
3. `setConfirmationMessage` 再加入第三项更新。

`onClick` 处理函数结束后，React 执行[“React 核心循环”](../02_state/06_core_react_loop.md)：再次调用 `App`，让三个状态变量同时采用新值。组件返回段落，React 删除 `<button>` DOM 节点并创建 `<p>`。

如果每次状态更新都同步触发完整渲染，流程会变成：

1. `setUser(null)` 后立刻重新渲染。
2. 回到事件处理函数，`setStatus('initial')` 再触发一次渲染。
3. 最后 `setConfirmationMessage(...)` 触发第三次渲染。

这样不仅做了三倍的渲染工作，还会产生中间状态不一致的问题。

例如，只处理完 `setUser` 时，`user` 已经是 `null`，但 `confirmationMessage` 仍是 `undefined`，组件会暂时生成：

```jsx
<p>{undefined}</p>
```

把更新放入队列后，React 可以进行**批处理**（batching）。React 18 及更高版本会在安全时批处理 React 事件以及许多其他异步边界中的更新，再渲染一致结果。具体调度时间属于实现细节；代码应依赖渲染快照和 updater 语义，而不是假定若干毫秒后一定完成。

如果同一批中的多项更新都依赖同一个 state，应传入 updater 函数，例如 `setCount((current) => current + 1)`。React 会按顺序把这些函数应用到待处理值。

完整示例：

```jsx
import React from 'react';

function App() {
  const [user, setUser] = React.useState({ name: 'Alyssa' });
  const [status, setStatus] = React.useState('ready');
  const [confirmationMessage, setConfirmationMessage] = React.useState();

  if (!user) {
    return <p>{confirmationMessage}</p>;
  }

  return (
    <button
      onClick={() => {
        setUser(null);
        setStatus('initial');
        setConfirmationMessage("You have been logged out.");
      }}
    >
      Log Out
    </button>
  );
}

export default App;
```
