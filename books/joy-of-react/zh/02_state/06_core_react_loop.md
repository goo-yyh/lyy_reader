# 核心 React 循环

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/03.01-core-react-loop

因此,我们已经看到,当我们通过调用设置函数来更新状态变量时(`setCount`),UI得到更新. **But how does this work, exactly?**

这个问题直接涉及 React。毕竟,图书馆被字面上命名 *reacts* 更改状态!

这是一个问题,我们将继续回到,在整个课程, 当我们建立 我们的精神模型如何 React 工作时 但看看能不能开始回答!

让我们继续用我们的“对抗”例子:

```jsx
function Counter() {
  const [count, setCount] = React.useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Value: {count}
    </button>
  );
}
```

作为一点回顾,让我们来谈谈当这个组件首次被推出时会发生什么.

我们 `Counter` 函数返回一组 JSX让我们重新写成纯洁的 JavaScript,所以我们可以看到 到底是怎么回事在这里:

```js
function Counter() {
  const [count, setCount] = React.useState(0);

  return React.createElement(
    'button',
    { onClick: () => setCount(count + 1) },
    'Value: ',
    count
  );
}
```

当这个代码运行时, `React.createElement` 生成一个 React 元素,这是一个平面 JavaScript 对象。 看起来是这样的:

```js
{
  type: 'button',
  key: null,
  ref: null,
  props: {
    onClick: () => setCount(count + 1),
    children: 'Value: 0',
  },
  _owner: null,
  _store: { validated: false }
}
```

正如我们在最后一个模块中得知的, React 基本内容 [descriptions of the UI we want](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/01-hello-react#two-create-a-react-element)。在这种情况下,我们要有一个包含“价值:0”文字的按钮。

我们可以 *visualize* 这个 JavaScript 对象为: HTML 片断 :

```html
<button>
  Value: 0
</button>
```

我们 React 元素,该 JavaScript 对象, 是描述此 DOM 结构。 React 把它变成真的 它创造了一个 `<button>` DOM 节点并附在页面上。

我没有显示 `onClick` 这个小草图中的处理者,但它在很大程度上是这个过程的一部分. 何时 React 创建并注入 `<button>` DOM 节点,它带有我们的处理器功能。

**Now, let's think about what happens when this button is clicked.**

那个 `setCount` 函数将被调用,我们将通过一个新的值。 `count` 将增加,从0增加到1。

**Whenever a state variable is updated, it triggers a *重新放弃*.*再一次, React 将呼叫 `Counter` 函数。 这创造了全新的 React 元素,我们想要的UI的新描述.

新的 React 元素描述 DOM 结构 :

```html
<button>
  Value: 1
</button>
```

(我在这里展示) HTML 因为它更容易展示, 但实际上, React 处理 JavaScript 描述此标记的对象。 )

**Each render is like taking a snapshot.** 根据组件的道具/状态,我们生成一个描述,显示UI应该是什么样子. 这就像一张照片 捕捉事物在某一时刻。

于是, React 有两个快照:

```html
<button>
  Value: 0
</button>
```

```html
<button>
  Value: 1
</button>
```

用户点击了按钮,第二张快照被生成. React 现在必须想办法 *update* 联合国 DOM,使其与最新快照相符。

你知道那些展示两个稍有不同图像的游戏吗, 你必须发现这些差异?

![two cartoon images side-by-side, with several subtle differences](../../images/02_state_06_01_two_cartoon_images_side_by_side_with_several_subtle_differences.png)

(资料来源: [Wikipedia](https://en.wikipedia.org/wiki/Spot_the_difference))

React 基本上必须玩这种游戏, 寻找两个快照之间的变化。

这个过程被称为 *reconciliation*使用精致的算法 React 找出什么变了 它看到按钮的文本内容已经从"Value: 0"改为"Value: 1".

一次 React 解决了谜题 并找出了什么是不同的 它需要 *commit* 这些变化。 用手术精度,它更新 DOM,只注意微调 需要微调的东西。

在这种情况下,手术会像:

```js
button.innerText = "Value: 1";
```

**This is the fundamental "flow" of React, the core loop.** 我们可以想象这种序列:

挂载

触发

渲染器

提交

### 挂载

当我们第一次制作组件时,没有先前的快照可以比较. 于是, React 将创建所有必要的 DOM 节点从头开始,然后注入页面.

**Note:** 你当然可以 *click the boxes* 探讨上述四个阶段的每一个阶段。
