# 面试中的旧版 React 概念

一些代码库和面试题仍在使用早于 Hooks 的模式。真正有价值的能力是做出转换：定义模式，解释它为何出现，指出今天还会在哪里遇到，并说明当前替代方案，而不是武断地认为旧代码一定错误。

## 展示组件与容器组件

这种约定把界面渲染与数据访问、流程协调分开：

- 展示组件通过 props 接收数据和回调；
- 容器负责获取数据、拥有流程状态，再把结果向下传递。

这些名称已经带有历史色彩，但设计问题依然有用：哪个组件应该知道这个数据来源或业务规则？Hooks 以及服务端、客户端边界提供了更多选项，现代代码不必把每个组件强行归入两类之一。

```jsx
function CounterView({ count, onIncrement }) {
  return (
    <button onClick={onIncrement}>
      Current count: {count}
    </button>
  );
}

function CounterFeature() {
  const [count, setCount] = React.useState(0);

  return (
    <CounterView
      count={count}
      onIncrement={() => setCount((value) => value + 1)}
    />
  );
}
```

只有当边界能改善复用、测试或理解时才拆分组件，不要只为满足一个标签而拆分。

## 高阶组件

高阶组件简称 HOC，是一个接收组件并返回另一个组件的函数。Hooks 出现前，库常用 HOC 注入共享数据或行为；现有 API 中仍能见到它。

```jsx
function withCurrentUser(WrappedComponent) {
  function ComponentWithCurrentUser(props) {
    const user = useCurrentUser();
    return <WrappedComponent {...props} user={user} />;
  }

  ComponentWithCurrentUser.displayName =
    `withCurrentUser(${WrappedComponent.displayName ||
      WrappedComponent.name ||
      'Component'})`;

  return ComponentWithCurrentUser;
}
```

回答时应提到实际问题：注入的 prop 名称可能冲突，包装器会增加组件树层级，ref 和静态属性需要显式处理，TypeScript 类型也可能变复杂。如果使用方可以直接调用，自定义 Hook 通常更清楚；但当 API 必须转换组件时，HOC 仍然有效。

## 类组件生命周期方法

类组件仍然受支持，不过 React 建议新代码使用函数。[官方 `Component` 参考](https://react.dev/reference/react/Component)是当前事实来源。

常见方法及其职责：

| 方法 | 用途 |
| --- | --- |
| `render` | 返回界面，必须保持纯粹。 |
| `componentDidMount` | 第一次提交后进行同步。 |
| `componentDidUpdate` | 相关 prop 或状态更新后进行同步。 |
| `componentWillUnmount` | 撤销订阅或其他外部工作。 |
| `getSnapshotBeforeUpdate` | 提交前一刻读取 DOM 信息。 |
| `componentDidCatch` | 记录错误边界捕获的错误。 |
| `static getDerivedStateFromError` | 后代发生错误后选择回退状态。 |

带 `UNSAFE_` 前缀的方法属于旧 API，不应推荐给新代码。生命周期方法与 `useEffect` 之间不存在普遍的一一映射；Effect 用于同步外部系统，而许多旧生命周期用法只是派生计算，应放在渲染期间。

## Render Props

Render prop 是函数形式的 prop，组件通过调用它来决定渲染内容。这个 prop 可以叫 `children`、`render`，也可以使用领域相关名称。

```jsx
function CurrentPosition({ children }) {
  const position = useScrollPosition();
  return children(position);
}

function ProgressMessage() {
  return (
    <CurrentPosition>
      {({ y }) => <p>Scrolled {y} pixels</p>}
    </CurrentPosition>
  );
}
```

Render props 仍然可用，也能暴露受控的渲染决策。只共享 React 逻辑时，自定义 Hook 往往更简单；如果提供方需要拥有结构、时序或状态，而使用方负责提供视觉片段，组件 prop 依然有价值。

## React 事件对象

React 事件处理器接收具有一致接口的 React 事件对象。它提供 `target`、`currentTarget`、`preventDefault()` 和 `stopPropagation()` 等熟悉字段，也在需要底层浏览器事件时提供 `nativeEvent`。[官方事件对象参考](https://react.dev/reference/react-dom/components/common#react-event-object)记录了受支持契约。

需要掌握的现代细节：

- 返回 `false` 不会停止传播，必须调用相应方法。
- `currentTarget` 是当前正在运行 React 处理器的元素，`target` 是事件起点。
- React 事件对象已不再池化；`persist()` 仍然保留，但不会执行任何操作。
- 事件委托细节属于实现问题。不要把应用正确性建立在 React 把原生监听器挂在哪里之上。

## 经得起时间变化的回答格式

面对任何历史概念题：

1. 用一句话定义。
2. 展示最小且准确的示例。
3. 解释它当时解决的问题。
4. 说明当前替代方案及其取舍。
5. 指出在维护中的代码里是否仍会遇到。

这能展示上下文理解和判断力，而不是只背诵一串过时术语。
