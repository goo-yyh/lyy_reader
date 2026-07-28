# 碎片

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/05-fragments

让我们假设我们想结束 与以下 HTML:

```html
<h1>Welcome to my homepage!</h1>
<p>Don't forget to sign the guestbook!</p>
```

我们复制/复制这个 HTML 进入我们 React 应用程序,将其变成 JSX. **We wind up getting an error though:**

错误信息告诉我们使用“JSX 片段),我们很快会了解这一切. 但首先,我们先考虑一下 **Why does this produce an error?**

花几分钟时间 修补问题。 你能知道为什么这个无效吗?

> 提示
>
> JSX 能掩盖这到底是怎么回事 尝试转换 JSX 改为: `React.createElement` 函数调用! 它可能有助于说明问题。

仔细观察几分钟后,

视频摘要

这是其中一种情况: JSX 掩盖了真正的问题 如果我们把它变成纯净 JS这个问题变得比较清楚:

```js
function App() {
  return (
    React.createElement('h1', {}, 'Welcome to my homepage!')
    React.createElement('p', {}, "Don't forget to sign...")
  );
}
```

我们两个分开 `React.createElement` 函数调用, 我们正在尝试返回 *both* 他们。 这是不允许的 JavaScript!

远离 React 总而言之,这相当于试图这样做:

```js
function something() {
  let arr = [1, 2, 3];

  return (
    arr.push(4)
    arr.push(5)
  );
}
```

返回语句有单一表达的空间,但我们正在将两个表达词装在那里! 详情请查看 [Statements Vs. Expressions 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/02-statements-vs-expressions) 参考课程。

> 视频跳过 。

这就是为什么这个代码是无效的。 怎样才能修好?

一个选择是两个都包起来 React 隐藏中的元素 :

```jsx
return (
  <div>
    <h1>Welcome to my homepage!</h1>
    <p>Don't forget to sign the guestbook!</p>
  </div>
);
```

如果我们检查原始 JS,我们看到我们不再 返回多种表达式:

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

所以,这解决了语法错误,但它并不真正理想. 它会污染 DOM 有不必要的元素。 它甚至会导致无障碍性和布局问题,像这样:

```html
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

在此示例中,列表项意在单行显示,但 `<div>` 打开 Flexbox 算法。 也会产生 **invalid markup**这可能会给那些依赖诸如屏幕阅读器等辅助技术的人带来问题。

**Fortunately, there's a better way.** 我们可以用 *fragments*.

碎片是特别的 React 不产生 DOM 节点。 看起来是这样的:

```html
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

如果我们检查我们开发工具中的输出, 我们可以看到我们两个 HTML 要素, `<h1>` 和 `<p>`,直接坐在容器单元内(`<div id="root">`):

![Screenshot of the DOM structure from the above code playground](../../images/01_fundamentals_19_01_screenshot_of_the_dom_structure_from_the_above_code_playground.png)

裂痕让我们尊重 JavaScript 没有污染 HTML他们是个好选择!

## 简称

React 片段也可以使用以下语法创建:

```jsx
return (
  <>
    <h1>Welcome to my homepage!</h1>
    <p>Don't forget to sign the guestbook!</p>
  </>
);
```

这种短手语法可能看起来更神奇 有点奇怪 但我挺喜欢的 说明是"空" HTML 标记。

不管怎样, JSX 将编译为完全相同的 JavaScript:

```js
React.createElement(
  React.Fragment,
  {},
  /* Children here */
);
```

那个 React 团队包括这一特别部分,专门允许我们从一个部分返回多个要素,而不会污染 DOM这工具很棒!
