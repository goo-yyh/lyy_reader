# useEffect Hook

React 的渲染阶段应当保持纯粹：组件根据 props、state 和 context 计算 JSX，React 再把提交后的 DOM 与这份描述同步。修改浏览器标题、连接外部服务或注册订阅并不属于这项纯计算，它们需要在渲染完成后执行。

`useEffect` 用于把组件与 React 外部的系统保持同步。常见目标包括浏览器 API、网络连接、定时器和存储。它不应作为“渲染后随便运行一段代码”的通用工具；如果一个值能直接由 props 或 state 算出，就应在渲染中计算。

## Effect 与依赖项

下面的 Effect 把浏览器标签页标题同步到最新的 `count`：

```js
React.useEffect(() => {
  // Effect logic
  document.title = `(${count}) — Counter 2.0`;
}, [count]);
```

依赖数组描述了同步逻辑读取的响应式值。React 在首次提交后运行 Effect；之后每次提交时，它会用 `Object.is` 比较新旧依赖。`count` 发生变化时，Effect 会再次运行；其他状态单独变化时，不会触发这段同步。

三种写法的含义不同：

- 不传依赖数组：每次组件提交后都运行。
- 传入 `[count]`：首次提交后运行，并在 `count` 变化的提交后重新运行。
- 传入 `[]`：这段同步不读取会随渲染变化的响应式值，因此只与组件的挂载周期相关。开发环境中的 Strict Mode 还会额外执行一次设置与清理检查。

依赖数组不是让开发者自由选择的调度开关。Effect 中读取的所有响应式值都应列入依赖；lint 规则会帮助检查遗漏。

## Effect 的执行时机

Effect 在 React 把渲染结果提交之后执行，因此渲染期间不能依赖它已经完成。浏览器何时绘制页面、何时更新标签栏，以及 Effect 相对绘制的具体调度会受更新来源与浏览器调度影响，不应依赖“少于某个毫秒数”一类时序承诺。

这正是 Effect 适合 `document.title` 的原因：标题属于浏览器外部界面，不参与组件返回的 JSX。下面是完整计数器：

```jsx
import React from 'react';
import {
  ChevronUp,
  ChevronsUp,
  ChevronDown,
  ChevronsDown,
  RotateCcw,
  Hash,
} from 'react-feather';

function Counter({ name, initialVal = 0 }) {
  const [count, setCount] = React.useState(initialVal);

  React.useEffect(() => {
    document.title = `(${count}) — Counter 2.0`;
    console.log('Document title is:', document.title);
  }, [count]);

  return (
    <>
      <h2>Hi {name}!</h2>
      <div className="wrapper">
        <p>
          <span>Current value:</span>
          <span className="count">{count}</span>
        </p>
        <div className="button-row">
          <button onClick={() => setCount(count + 1)}>
            <ChevronUp />
            <span className="visually-hidden">
              Increase slightly
            </span>
          </button>
          <button onClick={() => setCount(count + 10)}>
            <ChevronsUp />
            <span className="visually-hidden">
              Increase a lot
            </span>
          </button>
          <button onClick={() => setCount(initialVal)}>
            <RotateCcw />
            <span className="visually-hidden">Reset</span>
          </button>
          <button
            onClick={() => {
              const nextCount = Math.ceil(
                Math.random() * 100
              );
              setCount(nextCount);
            }}
          >
            <Hash />
            <span className="visually-hidden">
              Set to random value
            </span>
          </button>
          <button onClick={() => setCount(count - 10)}>
            <ChevronsDown />
            <span className="visually-hidden">
              Decrease a lot
            </span>
          </button>
          <button onClick={() => setCount(count - 1)}>
            <ChevronDown />
            <span className="visually-hidden">
              Decrease slightly
            </span>
          </button>
        </div>
      </div>
    </>
  );
}

export default Counter;
```

在普通浏览器页面中运行这个组件，可以直接观察标签页标题与控制台输出。

## Strict Mode 中为什么可能运行两次

开发环境启用 Strict Mode 后，React 会为新挂载的 Effect 额外执行一次“设置 → 清理 → 再设置”检查，用来暴露缺少清理或无法安全重复执行的同步逻辑。这不是生产环境中的重复执行，也不应该通过关闭 Strict Mode 掩盖问题。

后面的 Strict Mode 章节会完整解释这套检查。当前只需记住：Effect 要能被清理并重新建立，组件才不会在重新挂载或依赖变化时泄漏外部资源。
