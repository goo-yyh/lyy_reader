# 为什么 React 重新招标

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/08.01-why-react-renders

所以,在我们讨论之前 `useMemo` 和 `useCallback`我们需要得到真正舒适的与 React 使循环。

在整个课程中,我们看到了如何称呼状态设置功能(例如. `setCount`, `setUser`)引发复命. React 需要捕捉到对于状态变量的这个新值, UI 应该是什么样子 。

事实上, **we've already learned a lot about re-renders.** 在这个课中,我们要细化我们所学到的东西, 稍作研究,看看我们是否能够把事情弄得更清楚一些。

## 基本规则

因此,让我们从一个基本的事实开始: **Every re-render in React starts with a state change.** 它是唯一一个“触发”在 React 用于重新交付部件。

现在,这听起来可能不对... 毕竟,当他们的道具变换时,组件不会重新交代吗?

事情是这样的:当一个组件重新投放时, **it also re-renders all of its descendants.**

举个例子:

在这个例子中,我们有三个组成部分: `App` 在顶端,这使得 `Counter`,它使得 `BigCountNumber`.

内 React,每个状态变量都附加在某个特定组件实例上。 在这个例子中,我们有一个单一的状态, `count`,与 `Counter` 组件。

每当这个状态改变, `Counter` 复授记曰. 因为 `BigCountNumber` 正在由 `Counter`,它也会重新投降。

这个 *interactive graph* 显示这个机械师在行动。 单击“递增”按钮触发状态变化 :

应用

计数器

计数: 0

增加额

大数

道具 : {计 }

(绿色闪光表示一个组件是 *re-rendering.*)

好吧,我们走开 *Big Misconception #1*: **The entire app re-renders whenever a state variable changes.**

我知道有些开发者认为 每一个州都变了 React 强制进行全程序渲染 但事实并非如此 重组只影响拥有状态+其后代的组件(如果有的话). 那个 `App` 在此示例中,组件无需在 `count` 状态变量变化。

与其把这当作惯例 不如退一步看看能不能找出 *why* 它的工作这种方式。

React“主要工作”是使应用程序UI与 React 状态。 重新投降的意义在于 **figure out what needs to change.**

让我们考虑上面的“顾问”的例子。 当 `Counter` 组件首先挂载, React 制作所有相关内容,并提出以下草图说明 DOM 应该看起来像:

```html
<main>
  <p>
    <span class="prefix">Count:</span>
    0
  </p>
  <button>
    Increment
  </button>
</main>
```

当用户点击按钮时, `count` 状态变量翻转从 `0` 改为: `1`如何影响UI? 这就是我们希望从做另一个渲染学出来的!

React 重运行代码 `Counter` 和 `BigCountNumber` 组件,我们生成一个新的图片 DOM 我们要:

```html
<main>
  <p>
    <span class="prefix">Count:</span>
    1
  </p>
  <button>
    Increment
  </button>
</main>
```

正如我们所了解到的,每个渲染就像一个快照, 照片告诉我们什么是UI *should* 看起来像,基于当前应用程序状态。

React 然后玩一个“找出差异”的游戏,找出快照之间的变化。 在这种情况下,它认为我们的段落有一个文本节点,该节点从2000年1月1日起改变。 `0` 改为: `1`,因此它编辑文本节点以匹配快照. 确信它的工作已经完成, React 平定后,等待下一次州变. 这就是我们所谓的 **core React loop.**

考虑到这个框架,让我们再看看我们的渲染图:

应用

计数器

计数: 0

增加额

大数

道具 : {计 }

我们 `count` 状态与 `Counter` 组件。 因为数据无法在 React 应用,我们知道这种状态变化不可能影响 `<App />`。所以我们不需要重置组件。

但我们 *do* 需要重新放弃 `Counter`孩子们, `BigCountNumber`。这是实际显示 `count` 状态。 如果我们 *don't* 我们不知道我们段落的文本节点应该从 `0` 改为: `1`我们需要把这个部分纳入我们的草图。

重新交接的要点是找出状态变化应如何影响用户界面. 所以我们需要重新配置所有可能受影响的部件, 以获得准确的快照。

## 和道具无关

好吧,让我们谈谈 *Big Misconception #2*: **A component will re-render because its props change.**

让我们用一个更新的例子来探索.

在下面的代码中,我们的“顾问”应用程序得到了全新的组件, `Decoration`:

```html
import React from 'react';

import Decoration from './Decoration';
import BigCountNumber from './BigCountNumber';

function Counter() {
  const [count, setCount] = React.useState(0);
  
  return (
    <main>
      <BigCountNumber count={count} />
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      
      {/* 👇 This fella is new 👇 */}
      <Decoration />
    </main>
  );
}

export default Counter;
```

(这有点拥挤,所有组件都放在一个大文件里,所以我擅自重组。) 但总的构成结构是相同的,除了新的 `Decoration` (a) 将数据输入系统。

我们的柜台现在有一艘可爱的小帆船在角落里 由The `Decoration` 组件。 这不取决于 `count`,所以它可能不会 恢复当 `count` 改变,对不对?

嗯,呃,不完全一样。

应用

计数器

计数: 0

增加额

大数

道具 : {计 }

装饰

当一个组件重置时, 它会尝试重置 *all* 不论他们是否通过道具传递 某个特定的状态变量

现在,这似乎反直觉... 如果我们不通过 `count` 作为道具 `<Decoration>`为什么它需要重新投降?

答案是这样的: React 100%地确定,是否 `<Decoration>` 直接或间接取决于 `count` 状态变量。

在理想的世界里, React 组成部分总是“纯粹”。 纯元件就是 **always** 当给与相同的道具时,生成相同的UI.

在现实世界中,我们的许多组成部分是不纯洁的。 制造出不洁的成分是令人惊讶的容易. 例如:

```js
function CurrentTime() {
  const now = new Date();

  return (
    <p>It is currently {now.toString()}</p>
  );
}
```

此组件每次渲染都会显示不同的值,因为它依赖于当前时间!

这个问题的潜伏版本与Refs有关. 如果我们通过一个裁判作为道具, React 从上次变形后我们是否就变了 因此它选择了重新投降,在安全方面。

React'#1的目标是确保用户看到的UI与应用程序状态保持"同步". 于是, React 将犯错误, *too many* {\fn黑体\fs22\bord1\shad0\3aHBE\4aH00\fscx67\fscy66\2cHFFFFFF\3cH808080}让大家知道 它不想冒险让用户看到一个僵硬的UI.

所以,回到我们的误解: **props have nothing to do with re-renders.** 我们 `<BigCountNumber>` 组件没有重递,因为 `count` 道具换了

当一个组件因状态变量之一更新而重新交代时, 重新交代将沿着树向下递升, 以便 React 找出新的快照应该是什么样子

尽管如此,我们可以做一些事情来优化这一进程。 我们将在接下来的几期课中学习我们的选择.

> 绘画与绘画
>
> 讨论这些东西时, [“rendering” isn’t the same thing as “painting”](https://courses.joshwcomeau.com/joy-of-react/02-state/03.02-rendering-vs-painting)。重新投降不会触动 DOM 除非有东西需要更新。
>
> 不必要的重交 *can* 如果调节过程必须比较大量 React 元素。 在接下来的教训中, 但我认为, *most* 重犯可忽略不计。 React 我们不需要多少微量管理它。
