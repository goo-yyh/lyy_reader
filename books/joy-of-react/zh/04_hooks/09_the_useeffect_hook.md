# 使用效果钩

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.01-use-effect-hook

视频摘要

- 在课程的前两个单元中,我们谈到了“核心” React 循环: React a 块 JSX并产生结果 DOM当 JSX 更改(例如因为状态或道具改变), React 将更新 DOM 要匹配,总是保持同步。 这是 React其主要任务,主要目的
- 但对于跌落的东西,
  
  外部
  
  这主要工作? 例如,如果我们想要更新文档的标题,包含状态变量呢?
- 这被称为
  
  副效应
  
  . 副作用的其他例子包括与本地存储进行互动,或提出网络请求.
- React 给我们一个管理副作用的具体工具:
  
  使用效果
  
  钩子. 我们传递一些代码给
  
  使用效果
  
  ,通过回调函数,以及 React 在每次变奏后 都叫我们发挥这个功能
- 何不直接在组件中工作?
  
  我们
  
  能够
  
  不过
  
  使用效果
  
  给我们更多的工具。
- 我们可以说明
  
  依赖关系
  
  因此,只有在某个特定值发生变化时,效果才会运行。 例如:

```js
React.useEffect(() => {
  // Effect logic
  document.title = `(${count}) — Counter 2.0`;
}, [count]);
```

- 通过指定
  
  [数
  
  我们说的是 效果逻辑应该
  
  仅限
  
  运行
  
  计数
  
  变量变化。
- 无论我们在依赖阵列中具体指明什么,效果总是在第一次渲染之后发生。

> 视频跳过 。

> 关于速度/性能的说明
>
> 在以上视频中,我提到更新标题不是 *quite* 在实时。 我意识到你可能认为这种延迟是由使用效果造成的, 因为使用效果火灾 *after* 使出力量来
>
> 说实话 **useEffect fires near-instantaneously.** 延迟可忽略不计,通常小于一毫秒。
>
> **Why is there a delay, then?** 当我们更新 `document.title`,浏览器不会立即将这个更改传播到标签的标题. 我不知道为什么,但每当我们改变文件的标题时,总是有些延迟.

## 以此为例

这个例子的微妙之处,以及我在本地的代码编辑器中这样做的原因,就是当这个课程游乐场使用交互式沙盒时,文档的标题是不可见的.

反正我把沙盒放在下面,加了一个 `console.log` 以显示新值。 也欢迎你 [run the code locally on your machine](https://github.com/joy-of-react/counter-title-example),如果您真的想要挖掘这个例子。

```html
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

## 严格模式获取cha

在我们深入之前 `useEffect`我想说一个很常见的绊脚石

随你用 React 在这个课程平台之外,你可能会注意到一些奇怪的事情:效果似乎正在运行 *twice* 当组件首次挂载时。

这是因为一个被称为 *Strict Mode*在严格模式中, React 将自动重运行 某些块代码, 而我们正在研究我们的应用程序。 这样做是为了突出潜在的问题。

**For now, Strict Mode is disabled on this course platform.** [In a few lessons](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.10-strict-mode)我们将学习所有关于严格模式的知识 从那时起,它将被启用 在所有的沙盒 在这个课程。
