# 在挂载时建立同步

有些外部同步需要从组件挂载开始，并持续到组件卸载。例如，让刚出现的输入框获得焦点，或在窗口上注册全局事件。

## 挂载后聚焦输入框

先从一个受控搜索框开始：

```jsx
function App() {
  const [
    searchTerm,
    setSearchTerm,
  ] = React.useState('');

  return (
    <main>
      <form>
        {/* I want to focus this input on mount: */}
        <input
          value={searchTerm}
          onChange={(event) => {
            setSearchTerm(event.target.value);
          }}
        />
        <button>Search</button>
      </form>
    </main>
  );
}
```

要调用输入框的 `.focus()` 方法，先用 ref 保存 DOM 节点：

```jsx
function App() {
  const [
    searchTerm,
    setSearchTerm,
  ] = React.useState('');

  const inputRef = React.useRef(null);

  return (
    <main>
      <form>
        <input
          ref={inputRef}
          value={searchTerm}
          onChange={(event) => {
            setSearchTerm(event.target.value);
          }}
        />
        <button>Search</button>
      </form>
    </main>
  );
}
```

不能在渲染期间直接调用节点方法：

```jsx
function App() {
  const [
    searchTerm,
    setSearchTerm,
  ] = React.useState('');

  const inputRef = React.useRef(null);
  inputRef.current.focus();

  // ✂️
}
```

渲染时 React 还没有把本次结果提交到 DOM，`inputRef.current` 仍为 `null`，上面的代码会产生 “Cannot read properties of null” 错误。节点要到提交阶段才会写入 ref。

如果聚焦行为依赖应用逻辑，可以在提交后的 Effect 中执行：

```jsx
function App() {
  const [
    searchTerm,
    setSearchTerm,
  ] = React.useState('');

  const inputRef = React.useRef(null);

  React.useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // ✂️
}
```

空依赖数组表示这段 Effect 不读取会随渲染变化的响应式值。生产环境中，每次挂载会在首次提交后运行一次；根级 Strict Mode 会在开发环境额外执行一次设置与清理检查。可选链 `?.` 则让节点意外不存在时不会抛错。

> 优先考虑 `autoFocus`
>
> 原生 HTML 属性写作：
>
> ```html
> <input autofocus type="text" />
> ```
>
> JSX 对应的 prop 使用驼峰命名：
>
> ```jsx
> <input autoFocus type="text" />
> ```
>
> 如果输入框每次挂载时都应直接获得焦点，优先使用 `autoFocus`。当焦点取决于业务条件、需要与其他系统协调，或目标节点在运行时才能确定时，再使用 ref 与 Effect。
>
> 无论采用哪种方式，都应谨慎移动焦点。没有明确交互原因的自动聚焦可能让键盘和屏幕阅读器用户失去当前位置。

## 全局订阅

如果只想在某个区域内跟踪指针，可以把 `onMouseMove` 写在对应元素上：

```jsx
<div
  onMouseMove={event => {
    setMousePosition({
      x: event.clientX,
      y: event.clientY,
    });
  }}
>
```

但要在整个窗口中跟踪指针，需要订阅 `window` 的 `mousemove` 事件。开始前，组件可以先只负责显示坐标：

> 提示
>
> 全局事件通过 `window.addEventListener` 注册。可以复习 JavaScript Primer 的[全局事件](../12_javascript_primer/17_global_events.md)。
>
> `mousemove` 事件的 `clientX` 与 `clientY` 提供相对于视口的指针坐标。

```jsx
import React from 'react';

function MouseCoords() {
  const [
    mousePosition,
    setMousePosition
  ] = React.useState({ x: 0, y: 0 });

  return (
    <div className="wrapper">
      <p>
        {mousePosition.x} / {mousePosition.y}
      </p>
    </div>
  );
}

export default MouseCoords;
```

一种不完整的实现是在没有依赖数组的 Effect 中注册监听器：

```jsx
React.useEffect(() => {
  function handleMouseMove(event) {
    setMousePosition({
      x: event.clientX,
      y: event.clientY,
    });
  }

  window.addEventListener('mousemove', handleMouseMove);
});
```

这段代码有两个问题：

1. 没有移除监听器。
2. 没有依赖数组，因此每次提交后都会再注册一个新监听器。第一次移动引发状态更新和渲染，新的提交又继续叠加订阅。

完整的订阅必须把注册与取消写在同一个 Effect 中：

```jsx
React.useEffect(() => {
  function handleMouseMove(event) {
    setMousePosition({
      x: event.clientX,
      y: event.clientY,
    });
  }

  window.addEventListener('mousemove', handleMouseMove);

  return () => {
    window.removeEventListener('mousemove', handleMouseMove);
  };
}, []);
```

这里的 `window.addEventListener` 是浏览器 API。Effect 负责连接 React 与这套外部事件系统，返回的函数负责断开连接。类似模式还适用于定时器、WebSocket 和 `ResizeObserver`。

## 对比执行过程

空依赖数组使订阅与一次组件挂载对应：

![空依赖数组下，首次提交后只建立一个长期过程](../../images/04_hooks_12_01_illustration_showing_how_the_effect_only_runs_after_the_first_render_starting_a.svg)

没有依赖数组时，每次提交都会再次建立过程：

![没有依赖数组时，多次渲染不断建立长期过程](../../images/04_hooks_12_02_illustration_showing_how_the_effect_only_runs_after_the_first_render_starting_a.svg)

用时序图表示，空依赖数组对应单次设置：

![空依赖数组的 Effect 时序](../../images/04_hooks_12_03_illustration_showing_how_the_effect_only_runs_after_the_first_render_starting_a.svg)

省略依赖数组则对应每次提交后设置：

![省略依赖数组的 Effect 时序](../../images/04_hooks_12_04_illustration_showing_how_the_effect_only_runs_after_the_first_render_starting_a.svg)

最终组件如下：

```jsx
import React from 'react';

function MouseCoords() {
  const [mousePosition, setMousePosition] = React.useState({
    x: 0,
    y: 0,
  });

  React.useEffect(() => {
    function handleMouseMove(event) {
      setMousePosition({
        x: event.clientX,
        y: event.clientY,
      });
    }

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="wrapper">
      <p>
        {mousePosition.x} / {mousePosition.y}
      </p>
    </div>
  );
}

export default MouseCoords;
```

清理函数不仅防止内存与行为泄漏，也保证开发环境 Strict Mode 的额外设置检查不会留下第二份监听器。下一节会进一步说明依赖变化与卸载时的清理顺序。
