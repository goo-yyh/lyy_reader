# 纯组件与 `React.memo`

上一节看到：父组件重新渲染时，默认会继续渲染后代，即使传给某个子组件的 props 没有变化。

在大型应用中，一次 state 更新可能带动几十甚至几百个组件执行，而其中真正需要产生新结果的只有一小部分。这时可以考虑 React 提供的性能优化工具：`React.memo`。

基本用法如下：

```jsx
function Decoration() {
  return (
    <div className="decoration">
      ⛵️
    </div>
  );
}

const PureDecoration = React.memo(Decoration);

export default PureDecoration;
```

`React.memo` 接收一个组件，返回它的记忆化版本。父组件再次渲染时，如果传入的每个 prop 与上次相比都没有变化，React 可以复用 `PureDecoration` 之前的结果，跳过这次由父组件带来的渲染。

默认情况下，React 使用 `Object.is` 逐个比较新旧 props。

这项技术称为 *memoization*，即记忆化。可以把它理解为 React 记住了上一次的界面快照：输入没有变化时，直接复用旧结果，而不重新生成一份完全相同的快照。

需要强调的是，`React.memo` 是性能优化，不是语义保证。记忆化组件自己的 state 更新时仍会渲染；它读取的 context 发生变化时也会渲染；React 还可能出于实现需要再次调用它。因此，组件必须在没有记忆化的情况下也能正确工作。

假设 `BigCountNumber` 和 `Decoration` 都由 `React.memo` 包装。`count` 更新后，`Counter` 会重新渲染，并尝试处理这两个子组件：

- `BigCountNumber` 接收的 `count` prop 已经变化，所以需要重新渲染。
- `Decoration` 没有 props，新旧输入相同，因此可以复用上一次的结果。

可以把 `React.memo` 想成一位偷懒但守规矩的摄影师：如果连续五次拍摄指令完全相同，它只拍一次，再交出五份副本；只有指令变化时，才重新按下快门。

下面是加入日志后的 `Decoration`。运行应用并观察控制台，就能看到它何时真正执行：

```jsx
import React from 'react';

function Decoration() {
  console.info('Decoration render');

  return (
    <div className="decoration">
      ⛵️
    </div>
  );
}

export default React.memo(Decoration);
```

总结：

- 组件会在挂载时渲染，之后可能因自身 state、祖先渲染或相关 context 更新而再次渲染。
- 默认情况下，组件渲染会继续遍历后代，即使后代的 props 没有变化。
- 当所有 props 通过 `Object.is` 比较都相等时，`React.memo` 可以跳过一次由父组件带来的渲染；但组件自身的 state 和 context 仍然可以让它更新。

> 为什么这不是默认行为？
>
> 重新渲染的成本常常被高估。像 `Decoration` 这样的小组件，重新执行几乎没有负担。相反，如果组件 props 很多、后代很少，逐项比较 props 甚至可能比直接重新渲染更慢。
>
> 因此，应先通过性能分析确认问题，再添加 `React.memo`。prop 比较本身也有成本，而大多数渲染并不昂贵。启用 React Compiler 的项目中，许多类似优化还可以由编译器自动完成。
