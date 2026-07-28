# 重审要点

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/02-elements

视频摘要

几年前 有人和我分享一个沙盒 从根本上改变了我对 React.

代码是这样的:

```jsx
import React from 'react';

function App() {
  const counterElem = <Counter />;

  return (
    <div>
      {counterElem}
      {counterElem}
    </div>
  );
}

function Counter() {
  const [count, setCount] = React.useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}

export default App;
```

那个 `Counter` 组件相当典型: `count` 状态变量从 0 开始。 该值在一个按钮内显示,可以点击该按钮来递增该值.

我们做一些 有点怪异的母部分,虽然:

```jsx
const counterElem = <Counter />;

return (
  <div>
    {counterElem}
    {counterElem}
  </div>
);
```

我们正在储存 `counterElem` 在变量中,然后在 JSX.

在UI,我们看到两个计数器,并肩:

![two buttons side-by-side showing the number 0 in each one](../../images/07_happy_practices_04_01_two_buttons_side_by_side_showing_the_number_0_in_each_one.png)

**Here's the question:** 你觉得我们点击第一个按钮会怎么样?

两个按钮会从0增加到1, 互相锁住吗? 或者每个按钮都有自己的 `count` 哪些可以单独递增?

下面,你会在操场找到这个代码。 看你的直觉,看看会发生什么!

如果你对结果感到惊讶,就花几分钟时间看一看能否理解到底发生了什么. 我们下面讨论。

> 视频跳过 。

我们讨论一下

视频摘要

*I'll warn you right now: this is a **dense** video, and I won't be able to summarize it super well. If you normally read the summaries instead of watching the videos, you might wanna make an exception for this one!*

你可能发现,每个柜台都是 *independent*这让我惊讶! 我希望他们能分享同样的状态。

我以为他们和我们一样的原因是 *a single React element*.

让我们看看这个没有 JSX:

```js
const counterElem = React.createElement(Counter);
// -> { type: Counter, props: {} }
```

那个 `createElement` 方法创建 React 元素, 一个平面 JS 对象。 然后我们在一个变量中存储了这个物体的参考文献, `counterElem`在返回代码中两次引用变量。

所以,如果我们只有一个 React 元素,不意味着我们只有一个 React 组件实例?

问题在于 **“creating an element” and “rendering a component” are two entirely different things.**

让我们放大一点。 在那个 `index.js` 文件,我们有这个代码:

```js
import App from "./App";

const container = document.getElementById('root');
const root = createRoot(container);

root.render(<App />);
```

我们创建一个 `App` 要素(`{ type: App }`),并将该元素传递给 React我们要求 React 为我们制造这个元素。

整个课程我都说 React 要素是: *descriptions of something we want to create*这有点像建筑师的计划

我最近得知建筑师计划有几层细节:

![Architectural plans for a fireplace, with 3 levels of detail. Level 1 is all outlines. Level 2 has some detail, but no flourishes. Level 3 is fully detailed.](../../images/07_happy_practices_04_02_architectural_plans_for_a_fireplace_with_3_levels_of_detail_level_1_is_all_outli.png)

我们创造的元素, `{ type: App }` 这就像0级。 它没有告诉我们我们想要的UI React 使出力量来!

为了得到更多的颗粒, React 必须使 `App` 组件。 那个 `App` 函数返回 a React 元素,应用程序的颗粒图。 是这样的:

```js
const counterElem = { type: Counter, props: {} };

const appSketch = {
  type: 'div',
  props: {},
  children: [
    counterElem,
    counterElem
  ],
};
```

这也许是一个二级草图; 我们知道我们需要一个有2个孩子的潜水器, 但我们不知道那些孩子到底是谁!

React 然后绘制地图 `children` 并循循同样的计划: `Counter` 包含以下细节的组件:

```js
const appSketch = {
  type: 'div',
  props: {},
  children: [
    {
      type: 'button',
      props: {
        onClick: function () {},
      },
      children: 0,
    },
    {
      type: 'button',
      props: {
        onClick: function () {},
      },
      children: 0,
    },
  ],
};
```

事实: `counterElem` 是一个对同一物体的引用,并不重要。 React 从来没有考虑过这一点! 相反,这个单数描述被多次使用,以渲染多个组件.

我们从顶部开始 `<App />`我们通过应用程序钻了下来 无论何时 React 元素是引用一个组件, 我们已经做了这个组件, 填充完整的图片。 我们的素描完成!

酷的是,我们掌握了真实的UI的准确描述. 如果我们在浏览器中检查它, 它看起来像:

```html
<div>
  <button>
    0
  </button>
  <button>
    0
  </button>
</div>
```

注意我们 JS 对象描述此标记是否完美 ?

过去 React 团队称之为 *Virtual DOM*中,每个组件产生一块 JS 说明应用程序的一部份。 通过在遇到它们时将组件渲染出来, 我们可以把所有的切片放在一起, 得到我们想要的UI的详细草图.

我觉得 React 团队停止使用这个术语,因为它令人困惑。 他们没说错,我们在鬼混 *Module 5* 我们刚刚到达了 我们有足够的背景 来理解这一点!

做了所有这些工作之后, React " 承诺 " 这些变化,通过创造必要的 DOM 节点。

---

让我们看看另一个例子。 这个有点相反,但它在同样的基础思想上发挥作用。

这是代码:

```jsx
import React from 'react';

function App() {
  const [color, setColor] = React.useState(null);

  return (
    <div>
      {color ? (
        <Counter color={color} />
      ) : (
        <Counter />
      )}

      <label htmlFor="color-picker">
        Select color:
        <input
          id="color-picker"
          type="color"
          value={color}
          onChange={(event) => {
            setColor(event.target.value);
          }}
        />
      </label>
    </div>
  );
}

function Counter({ color }) {
  const [count, setCount] = React.useState(0);

  return (
    <button
      style={{ color }}
      onClick={() => setCount(count + 1)}
    >
      {count}
    </button>
  );
}

export default App;
```

我们 `Counter` 组件现在有一个 `color` prop,我们有一个可控的颜色输入来改变这个值.

我们做了一些有点奇怪的事情

```jsx
{color ? (
  <Counter color={color} />
) : (
  <Counter />
)}
```

在第一次审判时 `color` 这是 `null`恶虫的树枝被夺去,而我们变成一个 `<Counter />`当用户选择新颜色时, `color` 是一个像 `#123123`,因此选择了真理分支。

**Here's the question:** 当我们从麻木树枝翻到真相树枝时 我们会摧毁/重建 `Counter` 组件实例? 还是它会重新使用现有的实例?

我最初的直觉是 它会破坏和重现这个案例。 毕竟,它是一个不同的块 JSX!

不过 React 我们的代码结构没有任何可见度 它只看到我们回来。

师拟出. 在第一个渲染时,我们返回一个 React 这样的元素 :

```jsx
const firstSketch = {
  type: 'div',
  props: {},
  children: [
    {
      type: Counter,
      props: {}
    },
    // ✂️ Ignoring the `<label>` since it doesn't change
  ]
}
```

那么,假设用户改变颜色。 新草图是这样的:

```jsx
const secondSketch = {
  type: 'div',
  props: {},
  children: [
    {
      type: Counter,
      props: {
        color: '#123123',
      }
    },
    // ✂️ Ignoring the `<label>` since it doesn't change
  ]
}
```

唯一的区别,到 React 看得出来,我们新增了一个 `color` 螺旋桨。 *And props change all the time;* 我们通常不会在道具改变时破坏/重建组件实例!

这是另一个反直觉的情况。 我们的大脑说,"但这是不同的! 这是不同的块 JSX! ! ! ! ! ! ! 来啊! 但随着我们的学习 React 要素是: *descriptions* 我们想要的。 那个 *identity* 说得没错

这东西很难缠绕我们的思想 我用过 React 很久了,它仍然让我兴奋! 这可能是几个月后值得回顾的教训之一,以巩固这些想法。

> 视频跳过 。

官方更深入地阐述了这个想法 React 文档:

- 保留和重置国

这是录像上的第二个沙盒,一个有色彩控制的:

```html
import React from 'react';

function App() {
  const [color, setColor] = React.useState(null);
  
  return (
    <div>
      {color ? (
        <Counter color={color} />
      ) : (
        <Counter />
      )}
      
      <label htmlFor="color-picker">
        Select color:
        <input
          id="color-picker"
          type="color"
          value={color}
          onChange={(event) => {
            setColor(event.target.value);
          }}
        />
      </label>
    </div>
  );
}

function Counter({ color }) {
  const [count, setCount] = React.useState(0);

  return (
    <button
      style={{ color }}
      onClick={() => setCount(count + 1)}
    >
      {count}
    </button>
  );
}

export default App;
```
