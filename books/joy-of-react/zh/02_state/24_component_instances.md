# 组件实例

函数组件本身只是函数，但 React 仍需区分组件在树中每一次已经挂载的出现位置。“组件实例”可以作为这种身份的概念名称，但它不是应用代码能够检查的公开 JavaScript 对象。

React 会把 state 和 Hook 槽位与组件在渲染树中的位置关联起来。身份取决于组件类型、兄弟节点中的位置，以及存在 key 时的 `key`：

- 相同类型在相同位置重新渲染时，会保留 state。
- 同一个组件出现在两个位置时，会拥有两份彼此独立的状态历史。
- 某个位置的类型或 key 改变时，该子树的 state 会重置。
- 组件从树中移除时会卸载，与这份身份关联的 state 也会释放。

因此，`useState` 不会把数据存在函数内部，也不会存在 React 元素对象中。数据由 React 持有，Hook 返回的是与当前正在渲染组件身份关联的值。

下面这个应用允许用户挂载或卸载 `Footer`。每次卸载都会销毁对应组件实例，因此 `Footer` 中选择的背景颜色也会随之丢失：

```jsx
import React from 'react';

function App() {
  const [
    includeFooter,
    setIncludeFooter,
  ] = React.useState(false);

  return (
    <>
      <h1>Some Application</h1>
      <form className="footer-toggle-wrapper">
        <input
          type="checkbox"
          id="footer-toggle"
          checked={includeFooter}
          onChange={(event) => {
            setIncludeFooter(event.target.checked);
          }}
        />
        <label htmlFor="footer-toggle">
          Toggle Footer
        </label>
      </form>
      {includeFooter && <Footer />}
    </>
  );
}

function Footer() {
  const [
    backgroundColor,
    setBackgroundColor,
  ] = React.useState('#232538');

  return (
    <footer style={{ backgroundColor }}>
      <form>
        <label htmlFor="bg-picker">
          Tweak background:
        </label>
        <input
          type="color"
          id="bg-picker"
          value={backgroundColor}
          onChange={(event) => {
            setBackgroundColor(event.target.value);
          }}
        />
      </form>
      <p>
        © Some Application Inc., 1998-present. All
        Rights Reserved.
      </p>
    </footer>
  );
}

export default App;
```

> 创建元素不会创建实例，渲染才会
>
> 假设有下面的代码：
>
> ```jsx
> import React from 'react';
>
> function Counter({ initialValue = 0 }) {
>   const [count, setCount] = React.useState(initialValue);
>
>   return (
>     <button onClick={() => setCount(count + 1)}>
>       {count}
>     </button>
>   );
> }
>
> const elem = <Counter initialValue={10} />;
>
> console.log(elem);
> ```
>
> 这里创建了一个 `<Counter />` 元素，却没有用它做任何事情。因此，`Counter` 组件并不会真正渲染，也不会产生组件实例或 `count` 状态变量。
>
> React 元素只是对目标内容的**描述**。从概念上说，这个元素包含组件类型及其 prop：
>
> ```js
> {
>   type: Counter,
>   key: null,
>   props: {
>     initialValue: 10
>   }
> }
> ```
>
> React 可能添加内部字段，而且这些字段会随版本以及开发或生产构建而变化。应当把 React 元素视为不透明对象；这里的重点是，它只描述一个组件，并不包含已经挂载的组件实例或其 state。
>
> 要让 React 建立已经挂载的组件身份，必须把元素渲染并提交到某棵树中：
>
> ```jsx
> import { createRoot } from 'react-dom/client';
>
> const root = createRoot(document.querySelector('#root'));
> root.render(<Counter initialValue={10} />);
> ```
>
> 把 `<Counter />` 描述交给 React 后，React 会计算组件；如果这次工作最终提交，它会把 Hook state 与该树位置关联，并向 DOM 添加得到的 `<button>`。
>
> React 元素在交给渲染器处理前不会产生效果。渲染工作也可能被重新开始或放弃，因此应用应依赖 React 公开的 state 与生命周期保证，而不是假定存在某个内部实例对象。
