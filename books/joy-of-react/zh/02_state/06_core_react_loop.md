# React 核心循环

调用 setter 函数（例如 `setCount`）更新状态后，界面也会更新。这个过程究竟如何发生？

问题直指 React 的核心：它会对状态变化作出“反应”。后续章节还会不断补充这套心智模型，这里先建立基础流程。

继续使用计数器示例：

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

先回顾组件第一次渲染时发生的事。

`Counter` 函数返回 JSX。把它改写成普通 JavaScript，可以更直接地看到底层结构：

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

代码执行时，`React.createElement` 会生成一个 React 元素。从概念上看，它包含下面这些公开信息：

```js
{
  type: 'button',
  key: null,
  props: {
    onClick: () => setCount(count + 1),
    children: ['Value: ', 0],
  }
}
```

React 元素是目标界面的不透明描述。控制台中真实的元素可能带有额外内部字段，但应用代码不应依赖它们。这里描述的是一个文字为“Value: 0”的按钮。

可以把这个 JavaScript 对象想象成下面的 HTML：

```html
<button>
  Value: 0
</button>
```

React 读取这份描述，创建真正的 `<button>` DOM 节点并把它加入页面。`onClick` 虽然没有显示在这段 HTML 草图中，却同样属于描述的一部分；React 创建按钮时会关联对应的事件处理函数。

接下来考虑用户点击按钮后的情况。

点击会调用 `setCount(1)`。它不会改写当前渲染闭包中的 `count` 变量，而是把更新加入队列，让下一次渲染读取到新状态。

**状态变量更新会触发重新渲染。** React 再次调用 `Counter` 函数，生成一个全新的 React 元素，也就是一份新的界面描述。

新元素描述的 DOM 结构如下：

```html
<button>
  Value: 1
</button>
```

这里只用 HTML 方便展示；React 实际处理的仍是描述这段标记的 JavaScript 对象。

**每次渲染都像拍下一张快照。** 组件根据当时的 prop 和 state 生成一份“界面此刻应该是什么样子”的描述。

现在 React 有前后两张快照：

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

用户点击后生成了第二张快照。React 需要更新 DOM，使它与最新快照一致。

这很像“找不同”游戏：

![两张并排的卡通图片，其中存在若干细微差异](../../images/02_state_06_01_two_cartoon_images_side_by_side_with_several_subtle_differences.png)

React 会比较两份快照，寻找发生变化的部分。

这个过程称为**协调**（reconciliation）。React 使用经过优化的算法确定差异，并发现按钮文字从 `"Value: 0"` 变成了 `"Value: 1"`。

确定差异后，React 会**提交**（commit）必要变更。它不会重建整棵 DOM，而会尽可能精确地只修改需要变化的部分。

从概念上说，必要的宿主更新只需改变受影响的文本节点：

```js
textNode.nodeValue = '1';
```

**这就是 React 的核心循环：** 更新触发后，React 渲染新快照，与旧快照协调，再把必要的 DOM 变更提交给浏览器。

## 初次挂载

组件第一次渲染时没有旧快照可供比较。此时 React 会从头创建所需 DOM 节点，并把它们插入页面。这个过程称为挂载（mount）。
