# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/05.01-sst-exercises

这些练习有点不同。 而不是被给予 *Acceptance Criteria* 并且要求修改代码, 这些练习更像 **thought experiments.** 在课程中,你会被展示出以前练习的解决方案, 并请求考虑你是否认为这些解决方案是可行的, 就一个单一的真理来源而言.

欢迎您仍然可以修改代码,如果您愿意的话,但练习的要点是评价代码. 它是否符合一个单一的真相来源的想法? 为什么?

## 反2.0重审

回来 [Module 2](https://courses.joshwcomeau.com/joy-of-react/02-state/03.04-use-state-exercises),我们编织了一个“2.0顾问”, 一种典型的 `Counter` 组件。

让我们通过这种控制/非控制组件的镜头来审视我们的解决方案,拥有单一的真理来源. 你觉得呢? 它是否遵循规则,还是我们应该做一些改变?

**My explanation:**

视频摘要

我选择这个例子是因为几个学生实际上问了这个问题,想知道这是否是一种坏做法! 很多人听说把道具复制到州里 是反模式的 React但这就是我们在这里所做的。

我们有一个单一的状态变量, `count`内部 `Counter` 组件。 因为它是在组件内管理的(而不是在消费者中) `App` 我们可以说,这是一个不受控制的组件 完全由自己管理... 但是,我们有了这个 `initialVal` 道具,而这个道具确实影响了状态!

就我们唯一关心的问题而言(表2中显示的“统计”) `Counter`),它确实似乎可以设置在两个不同的地方。

但问题是 道具是 *initialVal*没有 *value*. “初始”一词很重要。

假设 `initialVal` 被设定为状态变量 :

```jsx
import React from 'react';

import Counter from './Counter';

function App() {
  const [val, setVal] = React.useState(10);

  return (
    <>
      <Counter initialVal={val} />

      <button
        onClick={() => {
          setVal(Math.random());
        }}
      >
        Change value
      </button>
    </>
  );
}

export default App;
```

我们有一个按钮,可以随机 `val` 状态变量。

现在,让我们假设 我们点击按钮。 `val` 设置为随机小数,如0.96257135。 **I don't expect this to affect the UI, however.**

给道具一个名字 *initialVal*我们正在澄清,这个道具只用于 *initialized* 数值 `count` 状态变量。

**Here's how I like to think about it:** 从第一次到最后一次,我们的文本输入正由 `count` 状态变量。 即是真实之源. 但真相来源可能是 *initialized* 到消费者指定的值, 并传递作为道具。

这样做是有先例的。 让我们考虑一个不受控制的文本输入:

```jsx
<input
  defaultValue="hello world!"
/>
```

那个 `defaultValue` 属性允许我们指定一个不受控制的输入正在使用的初始值。 当组件首次挂载时,该值将注入 DOM,用于初始值,但它仍然是100%的不受控制的元素;它使用内部 DOM 状态,不 React 状态。

有多种真相来源的问题是 很难 *synchronize* 这往往使我们的代码混乱和混乱。 在这种情况下,虽然没有什么可以同步的,所以没有问题.

> 视频跳过 。

内 React只要清楚我们是在设定 *initial* 而改变道具不会影响国家

这不是我的观点,这是 [according to the React docs](https://reactjs.org/blog/2018/06/07/you-probably-dont-need-derived-state.html#recommendation-fully-uncontrolled-component-with-a-key).
