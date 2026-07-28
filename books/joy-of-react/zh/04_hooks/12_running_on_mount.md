# 运行在山上

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.04-running-on-mount

视频摘要

在这个视频中,我们探索如何构建“自动聚焦”文本输入,该输入在组件上架时捕获焦点。

假设我们有以下代码:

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

我们可以抓住一个 *reference* 输入 `useRef` 钩子,我们之前看到的:

```jsx
function App() {
  const [
    searchTerm,
    setSearchTerm,
  ] = React.useState('');

  const inputRef = React.useRef();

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

投入 DOM 节点有一个 `.focus()` 方法我们可以调用它聚焦, 但我如何做到这一点在挂载?

我可以试着做正确的事情:

```jsx
function App() {
  const [
    searchTerm,
    setSearchTerm,
  ] = React.useState('');

  const inputRef = React.useRef();
  inputRef.current.focus();

  // ✂️
}
```

不幸的是,这导致了一个错误:

无法读取未定义的属性( 读取“ 焦点 ” ) 。

问题是,当我们第一次创建 `inputRef`,是空的(`{ current: undefined }`). 它只捕捉输入 DOM 节点 *after* 第一次变身

解决办法是使用 `useEffect` 钩子 :

```jsx
function App() {
  const [
    searchTerm,
    setSearchTerm,
  ] = React.useState('');

  const inputRef = React.useRef();

  React.useEffect(() => {
    inputRef.current.focus();
  }, []);

  // ✂️
}
```

关键是 我们要通过一个 *empty dependency array*。这就是我们告诉 React“这种影响并不取决于任何其他价值”。 如果它不依赖于任何价值,它永远不会重跑!

效应总是在第一次渲染后发生,然后在依赖关系发生变化时再次发生。 这个结构保证它只在第一次渲染后运行.

> 视频跳过 。

这是视频里的沙盒 解析效果中的线条以拉动焦点 :

> “自动聚焦”属性
>
> HTML 窗体输入有 `autofocus` 属性,用于自动将元素聚焦在页面负载上 :
>
> ```html
> <input autofocus type="text" />
> ```
>
> 鉴于有内在的方法 自动聚焦一个输入, 我们为什么要经历所有的麻烦 `useRef` 和 `useEffect`??
>
> **Unfortunately, it isn't safe to use the `autofocus` attribute in React.**
>
> 那个 `autofocus` 属性只有在该元素在页面首次加载时才可靠。 如果元素在之后被动态地注入页面,那就行不通了.
>
> 并进 React, **pretty much every element is dynamically injected!** 唯一的例外是,如果您使用服务器侧渲染,即使如此,也只能用于用户访问您网站的第一个页面。
>
> 因此,上面显示的解决方案, 捕捉一个输入 与一个参考和触发 `.focus()` 在某种效果中,是解决问题的最佳方式 React.

## 订阅

假设我们要跟踪用户的光标位置. 当他们移动他们的鼠标, 我们会更新一些状态。

我们可以加上 `onMouseMove` 事件处理器到特定 DOM 节点,像这样:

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

只有在用户盘旋于此特定区域时, 才会成功 。 `<div>`虽然... 如果我们想跟踪他们的光标位置, 不论鼠标在视图中在哪里?

花点时间修补一下,如果你想的话, 看看能不能找到一个解决方案。 提供了一个沙盒:

> 提示
>
> 为了倾听全球事件,你可以使用 `window.addEventListener`。欲了解更多信息,请查看 [“Global Events” Lesson 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/14-global-events) 从 JavaScript 初标.
>
> 具体来说,你会想听 `mousemove` 事件。 您可以使用 `event.clientX` 和 `event.clientY`.

```html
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

> 此游乐场禁用热重装
>
> 我在这个课程平台上使用的游乐场组件,有一个热重装机。 当您对代码进行修改时,这些修改会立即应用,而不使用“result”面板进行全新更新。
>
> 这在大部分时间都非常有效, 但在某些情况下,重新运行 JavaScript 因为热重装机不够聪明, 无法清理或取消全球事件听众等内容。
>
> 为了防止任何可能的混乱, 我为这个游乐场取消了热装填器。 因此,“result”面板将完全重新装入每个代码更改。
>
> 此课程中还有少数其他游乐场也使热重装机停用. 在操场工具栏上,

让我们谈谈:

视频摘要

要听到全球鼠标移动事件,我们需要使用 `window.addEventListener`我们可以在效果钩上注册,像这样:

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

乍一看,这个 *seems* 工作时, **but there are two problems with this approach.**

首先,我们从来没有清理 我们的活动听众。 先把那个放在后面,我们谈谈清理 [the next lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.06-cleanup).

我想谈的是 **we're adding multiple event listeners.**

因为我们没有指定一个依赖阵列,这种效果将在每次渲染后运行. 这意味着每次用户的鼠标位置改变,我们都会打电话 `window.addEventListener` *again*如果100个鼠标移动事件起火,我们将有100个事件听众。

**`window.addEventListener` is a subscription.** 我们只想要订阅一次,当组件首次上架时。

正确的解决办法是这样的:

```jsx
React.useEffect(() => {
  function handleMouseMove(event) {
    setMousePosition({
      x: event.clientX,
      y: event.clientY,
    });
  }

  window.addEventListener('mousemove', handleMouseMove);
}, []);
```

`window.addEventListener` 不属于 React,这是的一部分 DOM。当我们称之为这种方法时,我们建立了一个长期的过程,它将在每次调用时调用我们的召回功能。 `mousemove` 检测到事件。

这与许多其他情况相同,例如:

- 运行间隔
- 打开网络套接字连接
- 使用
  
  调整观察员大小

我有一些插图,可以显示这里正在发生的事情。

使用空依存数组,在第一次渲染后,效果只运行一次,开始一个单一的长期过程:

![Illustration showing how the effect only runs after the first render, starting a long-running process](../../images/04_hooks_12_01_illustration_showing_how_the_effect_only_runs_after_the_first_render_starting_a.svg)

*Without* 然而,空依赖数组,我们的效果在每次渲染后运行,开始多个长期运行的过程:

![Illustration showing how the effect only runs after the first render, starting a long-running process](../../images/04_hooks_12_02_illustration_showing_how_the_effect_only_runs_after_the_first_render_starting_a.svg)

> 视频跳过 。

以下是影片中的图表:

**With an empty dependency array:**

![Illustration showing how the effect only runs after the first render, starting a long-running process](../../images/04_hooks_12_03_illustration_showing_how_the_effect_only_runs_after_the_first_render_starting_a.svg)

**With no dependency array:**

![Illustration showing how the effect only runs after the first render, starting a long-running process](../../images/04_hooks_12_04_illustration_showing_how_the_effect_only_runs_after_the_first_render_starting_a.svg)

以下是影片中的最后解决方案:

```html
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

> 缺少清理!
>
> 在我的解决方案上,我 *adding* 一个活动听众,但我从来没有 *remove* 活动听众。 这是一个问题——它可以引入内存泄漏和其他问题.
>
> [Soon](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.06-cleanup)我们看看如何清理我们的订阅。 在你完成这个课程之前,请不要在现实世界的项目中应用这些模式!
