# CSS 开发所需的 React 基础

React 应用中的 CSS 仍然遵循相同的层叠、布局和渲染规则。React 之所以重要，是因为组件决定哪些元素、属性、类名和内联值会进入这套层叠系统。

本章提供理解组件化 CSS 示例所需的最小 React 心智模型。

## 组件返回元素描述

```jsx
function Greeting() {
  return <p className="greeting">Hello!</p>;
}
```

`Greeting` 是组件，因为它是一个以 JSX 标签形式使用的函数。组件名以大写字母开头；`<p>` 这类小写标签表示内置宿主元素。

JSX 不是直接嵌在浏览器中的 HTML。编译器会把它转换为创建 React 元素描述的 JavaScript 调用，React DOM 再把这些描述与浏览器 DOM 协调。

## 挂载客户端应用

```jsx
import { createRoot } from 'react-dom/client';

function App() {
  return <main>Application content</main>;
}

const container = document.querySelector('#root');
const root = createRoot(container);
root.render(<App />);
```

一个容器只创建一次 root。服务端渲染框架通常提供自己的入口并使用 hydration，不会要求应用组件自行调用 `createRoot`。

## 会影响样式的 JSX 差异

CSS 类使用 `className`：

```jsx
<button className="primary-button">
  Save
</button>
```

`style` prop 接收 JavaScript 对象，标准属性名使用驼峰命名：

```jsx
<div
  style={{
    backgroundColor: 'rebeccapurple',
    inlineSize: 240,
    '--progress': 0.7,
  }}
/>
```

对需要长度单位的属性，React 会为数值添加 `px`；无单位属性仍保持无单位。CSS 自定义属性保留带连字符的名称，并写成字符串键。

伪类、媒体或容器查询、关键帧和共享规则更适合样式表。内联样式适合运行时计算出的值，尤其是 CSS 自定义属性。

## props 让组件适应不同数据

props 是父组件提供的输入：

```jsx
function IconButton({ icon, label }) {
  return (
    <button className="icon-button">
      <Icon name={icon} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

<IconButton icon="home" label="Go home" />
```

组件拥有公共结构与类名，props 提供不同使用位置之间的差异。

## `children` prop

写在组件开始和结束标签之间的内容会作为 `children` 传入：

```jsx
function IconButton({ icon, children }) {
  return (
    <button className="icon-button">
      <Icon name={icon} aria-hidden="true" />
      <span>{children}</span>
    </button>
  );
}

<IconButton icon="home">
  Go home
</IconButton>
```

`children` 是普通 prop。它可以是文本、一个元素、多个元素或其他计算出的 React 节点。组件可以包装、重排、继续传递它，也可以选择不渲染。

## 动态类名应来自真实状态

```jsx
function StatusBadge({ status, children }) {
  const className = `status-badge status-badge--${status}`;

  return (
    <span className={className}>
      {children}
    </span>
  );
}
```

```css
.status-badge {
  padding: 0.25rem 0.5rem;
  border-radius: 999px;
}

.status-badge--success {
  color: hsl(145deg 80% 22%);
  background: hsl(145deg 70% 92%);
}

.status-badge--error {
  color: hsl(0deg 75% 30%);
  background: hsl(0deg 80% 94%);
}
```

如果 `status` 可能来自组件外部，应验证或约束它。除非源码中出现每一个完整候选类名，否则构建工具无法可靠发现动态拼接的工具类片段。

视觉状态应与行为状态来自同一个事实。禁用按钮应使用原生 `disabled` 属性并通过 `:disabled` 设置样式，而不是另行维护无关的 `isVisuallyDisabled`。

## state 会请求下一次渲染

```jsx
import { useState } from 'react';

function Toggle() {
  const [isOn, setIsOn] = useState(false);

  return (
    <button
      type="button"
      className="toggle"
      aria-pressed={isOn}
      data-state={isOn ? 'on' : 'off'}
      onClick={() => setIsOn(current => !current)}
    >
      {isOn ? 'On' : 'Off'}
    </button>
  );
}
```

调用 setter 会把状态更新加入队列。React 用下一份状态再次调用组件，比较前后返回树，并把必要的 DOM 变化提交给浏览器。

`data-state` 这类稳定属性能让 CSS 定位组件状态，而不必耦合到 JavaScript 内部变量名：

```css
.toggle[data-state='on'] {
  background: hsl(145deg 70% 40%);
}
```

## 组件样式检查清单

- 先保证 DOM 语义正确，再考虑视觉样式。
- 每项样式职责只有一个清晰所有者。
- 类名、属性和自定义属性都从规范组件状态派生。
- 只有组件 API 明确承诺相应逃生通道时，才合并调用方提供的 `className` 与 `style`。
- 测试长内容、加载、错误、禁用、键盘焦点和减少动态效果状态。
- 组件边界不会阻断继承或 CSS 层叠。

需要更完整的 React 入门内容时，可阅读当前官方的 [React 学习指南](https://react.dev/learn)。
