# React 为什么会重新渲染

在学习 `useMemo` 和 `useCallback` 之前，需要先建立一个准确的 React 渲染模型。

前面已经多次调用 state setter（例如 `setCount`、`setUser`）来触发更新。state 变化后，React 要根据新值生成一份新的界面快照，才能判断屏幕上究竟需要改变什么。

## 基本规则

组件首次挂载时会渲染。之后，它可能因为下面几种原因再次渲染：

- 自己的 state 更新了。
- 某个祖先重新渲染，并再次渲染了它。
- 它所读取的 context 发生了变化。

默认情况下，一个组件渲染时，React 也会继续渲染它的后代。

props 是一次渲染的输入。prop 变化不会脱离父组件、单独给子组件安排一次渲染；实际过程是父组件先重新渲染，再创建带有新 props 的子元素。后面会看到，`React.memo` 可以根据 prop 的引用是否变化，跳过部分由父组件带来的渲染。

来看一个例子。组件树分为三层：最上方是 `App`，它渲染 `Counter`，而 `Counter` 又渲染 `BigCountNumber`。

每份 React state 都属于某个具体的组件实例。本例只有一个 `count` state，它属于 `Counter`。

`count` 变化时，`Counter` 会重新渲染；因为 `BigCountNumber` 是它的子组件，也会随之重新渲染。`App` 是 `Counter` 的父组件，不在这次更新向下影响的子树中，因此不会因为 `count` 变化而重新渲染。

这澄清了第一个常见误解：

> 任意 state 变化都会让整个应用重新渲染。

事实并非如此。state 更新会影响拥有这份 state 的组件，以及默认情况下它的后代，而不是整个应用。

理解原因比死记规则更有用。React 的核心职责是让界面与应用状态保持同步；重新渲染的目的，就是**计算哪些内容需要改变**。

`Counter` 首次挂载时，React 根据组件返回的元素得到一份类似下面的 DOM 草图：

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

点击按钮后，`count` 从 `0` 变为 `1`。React 重新执行 `Counter` 和 `BigCountNumber`，生成新的界面快照：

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

每次渲染都像一张照片，描述当前 props、state 和 context 下界面**应该**是什么样子。

React 比较新旧快照，发现文本节点由 `0` 变为 `1`，于是只在提交阶段更新这个节点，然后等待下一次更新。这就是 React 的基本循环。

`count` 属于 `Counter`。React 中的数据不会因为这次子组件 state 更新而反向流向 `App`，所以没有必要重新执行 `App`。但必须渲染 `BigCountNumber`：真正显示 `count` 的正是它。如果跳过它，React 就无法从新快照中得知文本应由 `0` 改为 `1`。

因此，一次更新需要覆盖所有可能受影响的后代，才能计算出完整、准确的新界面快照。

## Props 与父组件渲染

第二个常见说法是：

> 组件会因为 props 改变而重新渲染。

这个说法抓住了一部分现象，却没有描述真正的调度过程。来看更新后的计数器：

```jsx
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

现在 `Counter` 多渲染了一个 `Decoration`，用于在角落显示小帆船。它没有接收 `count`，似乎不该在计数变化时重新渲染。

但默认情况下，`count` 更新会让 `Counter`、`BigCountNumber` 和 `Decoration` 都再次渲染；只有子树之外的 `App` 不受影响。

当一个组件重新渲染时，React 通常会继续渲染它的所有后代，不论某份 state 是否通过 props 直接传给了它们。

原因在于，React 很难百分之百确认 `Decoration` 是否直接或间接依赖了 `count`。React 组件应当是纯函数：只要 props、state 和 context 相同，就应产生相同输出。但实际代码中很容易写出不纯组件，例如：

```jsx
function CurrentTime() {
  const now = new Date();

  return (
    <p>It is currently {now.toString()}</p>
  );
}
```

这个组件每次渲染都会读取当前时间，因此即使没有 props，输出也可能不同。

ref 是另一个更隐蔽的例子。如果把 ref 作为 prop 传入，React 无法仅凭引用判断其中的值是否已被修改。为了避免界面过期，React 会偏向多做一次渲染。

因此，更准确的表述是：prop 变化本身不是一套独立的子组件调度器。在这个例子里，`BigCountNumber` 之所以渲染，是因为父组件再次渲染了它；新的 `count` prop 会决定这次渲染的输出，并在加入记忆化后成为能否跳过渲染的重要依据。

一次更新通常会从受影响的组件开始，继续遍历其后代，以计算完整的新快照。与此同时，后代也可能因自己的 state 或所读取的 context 变化而独立触发渲染。

接下来会学习如何在确有必要时优化这一过程。

> 渲染不等于绘制
>
> 讨论性能时，要始终记住：[渲染和绘制不是同一回事](../02_state/07_rendering_vs_painting.md)。组件重新渲染，并不代表 React 一定会修改 DOM；只有新旧结果确实不同时，提交阶段才会更新页面。
>
> 如果协调过程需要比较大量 React 元素，不必要的重新渲染可能形成性能负担。但绝大多数渲染开销都很小，React 本身也针对这项工作做了优化。应先确认真实瓶颈，再决定是否需要手动管理渲染。
