# Fragment（片段）

假设我们希望最终得到下面这段 HTML：

```html
<h1>Welcome to my homepage!</h1>
<p>Don't forget to sign the guestbook!</p>
```

我们把这段 HTML 复制到 React 应用中，将它改写成 JSX，结果却遇到了错误。

错误信息建议我们使用 “JSX fragment”。稍后我们会详细了解它，不过在此之前，不妨先想一想：**为什么这段代码会报错？**

花几分钟尝试分析这个问题，看看能否找出这段代码无效的原因。

> 提示
>
> JSX 可能掩盖了这里真正发生的事情。试着把 JSX 转换成 `React.createElement` 函数调用，这或许能帮助你看清问题。

思考几分钟后，再对照下面的解释：

这正是 JSX 掩盖真实问题的典型情况。把代码转换为纯 JavaScript 后，问题就清楚多了：

```js
function App() {
  return (
    React.createElement('h1', {}, 'Welcome to my homepage!')
    React.createElement('p', {}, "Don't forget to sign...")
  );
}
```

这里有两个独立的 `React.createElement` 函数调用，而我们试图把它们**同时**返回。JavaScript 不允许这样做。

暂时完全抛开 React，这相当于编写了下面的代码：

```js
function something() {
  let arr = [1, 2, 3];

  return (
    arr.push(4)
    arr.push(5)
  );
}
```

一条 `return` 语句只能容纳一个表达式，但这里却塞入了两个表达式。有关这个概念的更多信息，可以参阅 [Statements Vs. Expressions 👀](../12_javascript_primer/03_statements_vs_expressions.md) 参考课程。

这就是原代码无效的原因。那么，该如何修复呢？

一种做法是用 `div` 包裹两个 React 元素：

```jsx
return (
  <div>
    <h1>Welcome to my homepage!</h1>
    <p>Don't forget to sign the guestbook!</p>
  </div>
);
```

检查对应的原生 JavaScript 后可以看到，我们不再返回多个表达式：

```js
return (
  React.createElement(
    'div',
    {},
    React.createElement('h1', {}, 'Welcome…'),
    React.createElement('p', {}, "Don't forget…"),
  );
);
```

这虽然解决了语法错误，却并不理想，因为它会向 DOM 中添加没有实际意义的元素，甚至可能引发布局和无障碍问题：

```jsx
import React from 'react';

function App() {
  return (
    <ul>
      <ListItems />
      <li>Item 3</li>
      <li>Item 4</li>
    </ul>
  );
}

function ListItems() {
  return (
    <div>
      <li>Item 1</li>
      <li>Item 2</li>
    </div>
  );
}

export default App;
```

在这个例子中，所有列表项本应显示在同一行，但额外的 `<div>` 会破坏 Flexbox 布局算法。它还会生成**无效的 HTML 结构**，可能给依赖屏幕阅读器等辅助技术的用户带来问题。

**好在 React 提供了更合适的方案：Fragment。**

Fragment 是一种特殊的 React 组件，它不会生成 DOM 节点。写法如下：

```jsx
import React from 'react';

function App() {
  return (
    <React.Fragment>
      <h1>Welcome to my homepage!</h1>
      <p>Don't forget to sign the guestbook!</p>
    </React.Fragment>
  );
}

export default App;
```

在开发者工具中检查输出，可以看到 `<h1>` 和 `<p>` 这两个 HTML 元素直接位于容器元素 `<div id="root">` 内：

![上述代码示例所生成的 DOM 结构](../../images/01_fundamentals_19_01_screenshot_of_the_dom_structure_from_the_above_code_playground.png)

Fragment 既遵守了 JavaScript 的语法规则，又不会用多余节点污染 HTML。

## 简写语法

React Fragment 还可以使用下面的简写形式：

```jsx
return (
  <>
    <h1>Welcome to my homepage!</h1>
    <p>Don't forget to sign the guestbook!</p>
  </>
);
```

这种写法乍看之下可能有些奇特，但它很形象：就像一个“空的” HTML 标签。

无论使用哪种写法，JSX 最终都会编译成完全相同的 JavaScript：

```js
React.createElement(
  React.Fragment,
  {},
  /* Children here */
);
```

React 团队专门提供了这个特殊组件，让我们能够从一个组件中返回多个元素，而不会向 DOM 中加入多余节点。
