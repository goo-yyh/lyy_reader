# 工具箱中的另一个工具

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/00-introduction

![Hooks cover](../../images/04_hooks_01_cover.png)

视频摘要

当我开始使用 React 2015年,组件看起来相当不同:

```jsx
const Button = React.createClass({
  state: {
    hi: 5,
  },

  handleClick(event) {
    console.log('Clicked!');
    this.setState({ hi: this.state.hi + 1 });
  },

  render() {
    return (
      <button onClick={this.handleClick}>
        {this.props.children}
      </button>
    );
  },
});
```

几年后,我们有了“类组件”,看起来是这样的:

```jsx
class Button extends React.Component {
  state = {
    hi: 5,
  };

  handleClick = () => {
    console.log('Clicked!');
    this.setState({ hi: this.state.hi + 1 });
  };

  render() {
    return (
      <button onClick={this.handleClick}>
        {this.props.children}
      </button>
    );
  }
}
```

在这两个时代,组件是工具箱中唯一的工具. 所有的问题 React 以组件解决。

现在,组件是伟大的。 能够将一些标记、样式和逻辑包装成一个单一的可重复使用的捆绑,这真是太好了。 但是没有 *every* 应该用这种方式解决问题。

例如动画. 当时流行的库,反应-运动,使用一种被称为 *render props*。看起来是这样的:

```jsx
import { Motion, spring } from 'react-motion';

class App extends React.Component {
  render() {
    return (
      <Motion
        defaultStyle={{ opacity: 0 }}
        style={{ opacity: spring(1) }}
      >
        {({ opacity }) => (
          <div style={{ opacity }}>
            This div fades in!
          </div>
        )}
      </Motion>
    );
  }
}
```

怎么会这样? 为什么这样 `Motion` 构成部分a *function* 小时候?

因此,这是一个组件被用作数据处理器的方法。 它不是直接生产一些UI,而是产生一个值. 我们给出一些数据,说明我们在不同的时间点想要的不透明度,它计算出当前值。

(如果你以前没看过这个模式,它可能没有任何意义... 不过没关系,这个模式现在大多无关紧要)

这不仅仅是动画 由于组件是工具箱中唯一的工具,我们需要将组件用于各种事物,包括:

- 从上下文提取数据(模块4讨论)
- 网络请求
- 滚动到挂载页面顶端的行为
- 懒散装其他部件

所有这些非UI的用例都导致了一种常见的情景,叫做 *Wrapper Hell*:

![Lots and lots of nested React elements](../../images/04_hooks_01_01_lots_and_lots_of_nested_react_elements.png)

为了帮助解决这些问题, React 团队开发a *second* 工具箱工具: **hooks.**

我们已经看到如何 `useState` 钩子让我们“进入” React 状态 :

```jsx
function Button({ children }) {
  const [hi, setHi] = React.useState(5);

  function handleClick(event) {
    console.log('Clicked!');
    setHi(hi + 1);
  }

  return (
    <button onClick={handleClick}>
      {children}
    </button>
  );
}
```

在这个模块中,我们将学习其他几种解决不同离散问题的手钩.

那个 *really* 钩子的酷点是 它们让我们可以包装 重新使用商业逻辑 就像一个 `Button` 组件可以围绕我们的应用程序, 我们可以创建自定义捆绑的商业逻辑, 如 `useMousePosition` 或 `useSpringAnimation`,可以在组件之间共享。

**Hooks are an incredible addition to React.** 尽管我是制造道具和老方法的大力支持者,但我必须承认,用钩子更好。

所有东西都有权衡 *some* 现在事情比以前复杂了 但总的来说 钩子是现代的 React 如此兴奋和有趣。

> 视频跳过 。

**Correction:** 这段视频的最后片段被误用 `this` 在函数组件内。 抱歉弄错了! 代码 *should* 已经:

```jsx
function Button({ children }) {
  const [hi, setHi] = React.useState(5);

  function handleClick(event) {
    console.log('Clicked!');
    setHi(hi + 1);
  }

  return (
    <button onClick={handleClick}>
      {children}
    </button>
  );
}
```
