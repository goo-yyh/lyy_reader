# 虎克规则

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/02-rules-of-hooks

所以,我们谈论了钩子是如何 特殊功能,让我们“进入” React 内经. `useState` 允许我们连接到组件实例 *state*例如,当 `useId` 允许我们在组件实例上创建和存储一个独特的标识符。

如果我们试图将这些功能称为 React 语境?

好吧,让我们试试:

除了擦拭错误之外,我们得到一个控制台信息,它看起来像:

**Warning:** 无效的钩子呼叫 。 钩子只能在一个函数组件的正体内调用. 这可能是出于以下原因之一:

1. 你可能会有不匹配的版本 React 和铸造者, React DOM)
2. 你可能会违反虎克规则
3. 你可能有一个以上的副本 React 在同一应用程序中

这表明有些事情发生了可怕的错误, 提供了3种可能性。 错误1和3提到罕见的边缘问题,但 **that second bullet point is interesting.** 什么是“钩子规则”?

首先,让我们明白 钩子很老 JavaScript 函数。 他们不像看上去那么神奇

但是,当我们调用这些功能时,它们"进入" React 内经. 我们可以抓住 React 戒备不严. 它期望这些钩子功能以非常具体的方式使用,如果我们违反这些期望,坏的事情就会发生.

我们应当学习两条“钩子规则”,以确保我们始终把钩子当作 React 等着吧

1. 钩子必须被调用在一个范围 React 应用。 我们不能叫他们出去 React 组件。
  
  *
2. 我们必须叫我们的钩子在
  
  组件的顶级。

第二项规则是 将大多数人送上门 师便打.

视频摘要

假设我们有以下代码:

```js
function TextInput({ id, label, type }) {
  let appliedId = id;

  if (typeof appliedId === 'undefined') {
    appliedId = React.useId();
  }

  return (
    <div className="text-input">
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        id={appliedId}
        type={type}
      />
    </div>
  );
}
```

那个 `TextInput` 组件选择 `id` 螺旋桨。 如果不提供,我们将自动生成一个.

这个 *seems* 像世界上最合理的事情, 但有一个大问题在这里: 我们违反了其中之一 **rules of hooks.**

规则说,我们 **not allowed to use the hook conditionally.** 我们从不把钩子放进去 `if` 条件,或 a `switch` 语句,或 `for` 循环,甚至内召回。

这似乎很武断,不是吗?

解释 *why* 这个规则的存在需要潜入一个兔子洞, 我并不想去那么深 刚刚,但让我们快速讨论 总体的想法。

假设我们建了一个有两块状态的组件:

```js
function TextInput({ id, label, type }) {
  const [x, setX] = React.useState();
  const [y, setY] = React.useState();
}
```

我们叫 `useState()` 两次,因为我们有两个不同的状态变量。

**Here's the question:** 怎么样 React *know* 我们要求哪个州?

注意,我们不给 React 每个州都有独一无二的身份证 我们不这样做:

```js
const [x, setX] = React.useState({ id: 'x' });
const [y, setY] = React.useState({ id: 'y' });
```

React 使用 **order of the function calls** 以计算每个钩子的状态。

如果我们使一个组件100倍, 它应该叫完全相同的钩子 完全相同的顺序。 当我们有条件地制造钩子时, 钩子有可能从一个变形到另一个变形!

这会导致 *very* 混淆错误, 其中 `y` 可指定变量为 `x` 状态。

本规则适用于: *all* 钩子,不只是 `useState`.

**So how do we solve our original problem?** 解决办法如下:

```js
function TextInput({ id, label, type }) {
  let generatedId = React.useId();
  let appliedId = id || generatedId;

  return (
    <div className="text-input">
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        id={appliedId}
        type={type}
      />
    </div>
  );
}
```

在这个修订版中,我们 *always* 电话 `React.useId()`不管他们有没有提供身份证

即使我们不需要身份证, 生成身份证似乎也太浪费了, 但幸运的是,这是一个非常快速的过程。 这对业绩没有显著影响。

> 视频跳过 。

这是录像里的沙盒:

```html
import React from 'react';

function TextInput({ id, label, type }) {
  // Here's the original code, violating the rule:
  //
  //   let appliedId = id;
  //   if (typeof appliedId === 'undefined') {
  //     appliedId = React.useId();
  //   }
  //
  // ...and here's the fixed code:
  const generatedId = React.useId();
  const appliedId = id || generatedId;

  return (
    <div className="text-input">
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        id={appliedId}
        type={type}
      />
    </div>
  );
}

export default TextInput;
```

> 有东西不见了
>
> 在这个例子中,我们 `TextInput` 缺少一些相当重要的道具: `value` 和 `onChange`没有这些道具,就不可能用 React 状态。
>
> 因为他们与这个课无关,
>
> 以下是更完整的执行:
>
> ```jsx
> function TextInput({ id, label, type, value, onChange }) {
>   let generatedId = React.useId();
>   let appliedId = id || generatedId;
>
>   return (
>     <div className="text-input">
>       <label htmlFor={appliedId}>
>         {label}
>       </label>
>       <input
>         id={appliedId}
>         type={type}
>         value={value}
>         onChange={onChange}
>       />
>     </div>
>   );
> }
> ```
>
> 后期,我们学习如何 [automatically delegate props](https://courses.joshwcomeau.com/joy-of-react/04-component-design/03-delegating-props) 在这样的情况下
