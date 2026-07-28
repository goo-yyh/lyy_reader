# React 元素、渲染树与状态身份

React 元素是不可变的 UI 描述。它不是 DOM 节点，不是已经挂载的组件，也不保存状态。

JSX 会创建这些描述：

```jsx
const greetingElement = (
  <Greeting name="Ada" />
);

const equivalentElement = React.createElement(
  Greeting,
  { name: 'Ada' }
);
```

这两个表达式在概念上等价。现代 JSX 转换可能调用 JSX 运行时辅助函数，而不是 `React.createElement`，但结果仍然是轻量元素描述，其中包含类型、属性与 key 等信息。

创建元素不会调用 `Greeting`，也不会创建 DOM。元素创建后，应按照官方 [`createElement` 参考](https://react.dev/reference/react/createElement)所述，把元素及其属性视为不透明且不可变的值。

## 一份描述可以占据两个位置

下面这个不常见的示例重复使用了同一个元素对象：

```jsx
function App() {
  const counterElement = <Counter />;

  return (
    <div>
      {counterElement}
      {counterElement}
    </div>
  );
}

function Counter({ accentColor }) {
  const [count, setCount] = React.useState(0);

  return (
    <button
      type="button"
      style={{ color: accentColor }}
      onClick={() => {
        setCount((current) => current + 1);
      }}
    >
      {count}
    </button>
  );
}
```

![两个彼此独立且都显示零的计数按钮](../../images/07_happy_practices_04_01_two_buttons_side_by_side_showing_the_number_0_in_each_one.png)

两个计数器仍然彼此独立。React 会在两个不同的子节点位置遇到这份描述，分别为每个位置渲染 `Counter`，并把不同状态关联到渲染树中的不同位置。

这是用于建立心智模型的示例，并不意味着普通 JSX 应该缓存到变量中。直接编写 `<Counter /><Counter />` 通常更清晰，也会产生两个相互独立的位置。

## 渲染与提交是两个阶段

渲染期间，React 会递归调用组件，计算下一份 UI 描述。渲染必须保持纯粹：相同的属性、状态与 Context 应产生相同结果，并且不能修改既有外部值。

提交期间，React 才会应用必要的 DOM 变化。组件可以重新渲染，而无需重新创建其 DOM 节点；只要新树与旧树兼容，React 就会复用节点。

官方的[渲染与提交](https://react.dev/learn/render-and-commit)指南介绍了触发、渲染与提交的完整顺序。

## 源码分支不决定身份

考虑同一个位置上的两个 JSX 分支：

```jsx
function App() {
  const [isHighlighted, setIsHighlighted] =
    React.useState(false);

  return (
    <div>
      {isHighlighted ? (
        <Counter accentColor="rebeccapurple" />
      ) : (
        <Counter />
      )}

      <label>
        <input
          type="checkbox"
          checked={isHighlighted}
          onChange={(event) => {
            setIsHighlighted(
              event.target.checked
            );
          }}
        />
        Highlight the counter
      </label>
    </div>
  );
}
```

切换分支不会重置 `Counter`。在两次渲染结果中，同一个 `<div>` 的第一个子节点都拥有相同组件类型，也没有不同 key。React 会保留其状态，只更新变化的属性与 DOM 样式。

React 不会把 JSX 表达式在函数源码中的位置当作组件身份，而是比较渲染返回的树。

## 什么会保留或重置状态

状态与渲染位置、组件类型和 key 相关联：

- 同一父级位置上的相同类型与 key 会保留状态。
- 移除该位置会丢弃其状态。
- 在该位置渲染不同类型会重置旧子树。
- 改变 key 会创建不同身份并重置子树。
- 把未设置 key 的组件移动到另一位置，通常会得到不同状态。

```jsx
function ProfileEditor({ account }) {
  return (
    <Editor
      key={account.id}
      account={account}
    />
  );
}
```

切换账户会有意赋予 `Editor` 新身份。它的本地表单状态与 DOM 会重新创建，而不是被另一个账户复用。

官方的[保留与重置状态](https://react.dev/learn/preserving-and-resetting-state)指南详细介绍了这些规则。

## 实际影响

1. 不要修改 React 元素对象，也不要尝试把状态附加到元素对象上。
2. 不要在另一个组件内部定义组件函数；每次渲染都会创建新的函数类型，可能重置嵌套组件。
3. 使用稳定 key 表达领域身份，而不是只为消除警告。
4. 只有确实希望重置整棵子树时，才改变 key。
5. 应根据返回的渲染树推理，而不是根据源码中出现了多少个 JSX 表达式推理。

这套模型把列表 key、条件渲染、表单重置与独立组件状态连接起来：React 会在树中保留身份，而元素只负责描述树中应包含什么。
