# 工具箱里的另一种工具

![Hooks 章节封面](../../images/04_hooks_01_cover.png)

React 的组件写法经历过几次明显变化。早期项目常用 `React.createClass`：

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

后来，类组件成为主流：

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

在这两个时期，组件几乎是 React 中复用能力的唯一载体。组件很擅长把标记、样式和交互逻辑封装成可重复使用的 UI 单元，但有些需求只想复用逻辑，并不需要额外生成一层界面。

动画库 `react-motion` 曾使用一种叫作 **render props** 的模式。组件接收函数形式的 `children`，计算数据后再调用这个函数：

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

这里的 `Motion` 不直接决定最终标记。它根据动画进度算出当前 `opacity`，再把结果传给调用方提供的函数。这个模式能够复用有状态逻辑，但嵌套较深，阅读数据来源和渲染层次都比较费力。

类似问题还出现在读取 context、发起网络请求、挂载后滚动页面和延迟加载组件等场景。为了共享非 UI 逻辑，应用往往需要层层嵌套高阶组件或 render-prop 组件，最终形成难以追踪的“包装器地狱”：

![大量嵌套的 React 元素](../../images/04_hooks_01_01_lots_and_lots_of_nested_react_elements.png)

Hooks 为 React 工具箱增加了第二种复用单元。`useState` 就是已经用过的 Hook：它让函数组件接入当前组件实例的状态。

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

组件仍然负责复用 UI，Hook 则负责复用有状态逻辑。我们可以把鼠标位置、动画状态或数据订阅封装成 `useMousePosition`、`useSpringAnimation` 一类自定义 Hook，再由多个组件组合使用，而不必为了传递数据额外增加 DOM 或包装组件。

Hooks 并不会让所有问题自动变简单。它们有严格的调用规则，副作用和依赖关系也需要谨慎处理。不过，它们让“界面结构”和“可复用逻辑”拥有各自合适的抽象，这正是现代 React 组件组合能力的重要基础。

最后，再给出完整的函数组件版本。事件处理函数直接使用当前渲染中的 `hi`，不需要类组件的 `this`：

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
