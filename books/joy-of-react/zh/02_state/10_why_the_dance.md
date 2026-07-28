# 为什么跳舞?

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/03.05-why-the-dance

视频摘要

因此,这是一个在社交媒体上流传的meme,在开发者社区:

![](../../images/02_state_10_01_khaby_svelte.jpg)

它显示TikTok的感觉 [Khaby Lame](https://www.tiktok.com/@khaby.lame?lang=en)他的整个想法是,他展示了事情是如何被过度设计的,并且可以大大简化。

这里的笑话是那个状态 React 这是 *so complicated*,虽然在Svelte(一个另类的前端框架,以角落中的"S"为代表)中,它更为直截了当.

在这部影片中,我们审视了为什么 React 做事情的方式,它做什么,为什么 *can't* 做它的方式斯维尔特做到这一点, 和为什么这 不一定是一个坏的事情。

先看一个典型的 React 设置 :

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

为了好玩,让我们试试这个Svelte的方式。 让我们转换这个代码:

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

看上去不错,但很不幸,它不起作用。

但为什么不呢? 斯维尔特做的,对不对?

是这样的: JavaScript 我们无法“观察”变量。 当我们重新分配 `count` 变量从 `0` 改为: `1`没有任何结果。

唯一可以更新UI的方法 React 是触发一个 *re-render*因为我们无法观察变量 React 根本不知道改变 `count` 变量应触发重击!

它在斯维尔特工作,因为斯维尔特不是 JavaScript这是一个习惯语言, *compiles* 改为: JavaScript。代码 *you* 在Svelte中写更简单,但它也更具有魔力;一个编译器会把它变成一个像 React但是它藏在窗帘后面 被遮住

假设我们有魔杖 我们可以改变 React API,无论我们想要什么。 也许我们可以做这样的事情:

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

我们改变 `count` 变量,然后我们明确告诉 React 用化妆重新投稿 `React.reRender()` 函数调用。

就算有这个方法 也没用

为了了解原因,让我们走出 React考虑一下香草 JS 视角 :

```js
function helloWorld() {
  let count = 0;
  count = count + 1;
}
```

当我们叫这个 `helloWorld()` 函数,我们初始化 a `count` 变量,但它的范围是这个 `helloWorld` 函数。 然后我们增加,然后功能结束。

假设我们连续多次调用此函数:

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

在每种情况下, `count` 将重新初始化为 `0`递增至 `1`。它不“记住”前一个函数调用值 !

现在,让我们再看看我们 React 示例:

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

当我们“放弃”一个组成部分时 React,我们引用函数。 这意味着,无论何时 `App` 它又运行了所有的密码 我们创造了一个新的 `count` 变量初始化为 0。 同样的问题!

我们需要做的是 保存这个部分之外的价值, 某处 React然后,我们可以把它拔出来。 也许这样的事情:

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

**In fact, this is pretty much what the `useState` hook does!**

让我们再看看原始代码:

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

我们创造了一个 `count` 有状态变量 `useState` 函数。 此值存在于 *component instance*很快我们会知道的

此函数给出了当前值: `count`,以及一个 `setCount` 函数。 此函数有两个目的:

1. 它可以让我们改变
  
  计数
  
  这是我们想的主要事情。
2. 它信号到 React 就像我们假设的那样
  
  React. rerender ().
  
  办法!

当我们想起来, 这其实是一个 *really elegant* 如何解决问题。

所以,我们... React 与斯维尔特方式相比, 复杂之处是正面的,而不是被扫到地毯下面。

这不是敲打斯维尔特。 说实话,斯维尔特很棒! 但这是重大的权衡,我不清楚一种方法在客观上优于另一种方法. 我个人更喜欢 *understand* 发生什么事了?

在我职业生涯的开始,我是一个后端开发者,使用 *Ruby on Rails*如果你不熟悉的话 铁路上的Ruby就是Ruby框架 *relies heavily on magic.* 你写一个很小的代码, 和一堆看不见的格林林踢成齿轮, 做一堆很酷的东西给你。

在最好的情况下,这是美妙的。 你可以快速移动... *at first*但最终,你遇到了一个错误的组合 *think* 它的工作,和如何做到这一点 *actually* 工作时 或者,也许你做一些 略非常规的方式。 或者,你撞到一些小虫 在框架。

当其中一件事情发生时,你突然迷失在树林里. 因为你不知道 *actually* 了解发生了什么,几乎不可能解决问题。 我和Ruby一起在铁道战壕里呆了好几天 试着回到幸福的道路

![Screenshot from the “Lost Woods” from Super Mario World](../../images/02_state_10_02_screenshot_from_the_lost_woods_from_super_mario_world.png)

那个 React 方法有一个更陡峭的学习曲线, 它可以感觉更多的高闪电, 但现在我明白了, 我从来没有感觉我在树林中迷路。 这也是我们创造 React 很高兴使用。

> 视频跳过 。

> 过时的语法
>
> 在这个视频中,我给一些 像这样的代码:
>
> ```jsx
> ReactDOM.render(<App />);
> ```
>
> 我在展示我的年龄 在这里,这就是我们 *used* 将提交 React 应用程序,但它改变了在 React 18. 相反的是:
>
> ```jsx
> import { createRoot } from 'react-dom/client';
>
> const root = createRoot(container);
> root.render(<App />);
> ```
>
> 请放心,我们用的是正确的/现代的语法 [earlier in the course](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/01-hello-react) 当我们讨论这个过程时 抱歉弄错了!
