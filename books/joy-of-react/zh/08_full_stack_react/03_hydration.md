# 水合

服务器渲染的 HTML 在 React 运行前就能发挥作用，但 HTML 本身无法保存 React 状态或事件处理器。**水合**是 React 接管已有服务器 DOM，并激活其中客户端组件的过程。

## 接管已有 DOM

纯客户端渲染的根节点使用 `createRoot`，因为 React 需要创建 DOM。服务器渲染的根节点使用 `hydrateRoot`，因为 DOM 已经存在：

```jsx
import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import App from './App.jsx';

hydrateRoot(
  document.querySelector('#root'),
  <StrictMode>
    <App />
  </StrictMode>
);
```

水合期间，React 会计算客户端树，把它与已有节点关联起来，安装事件处理，初始化状态并连接 ref。Next.js 等框架会在内部调用 `hydrateRoot`。

水合并不意味着每个在服务器渲染的组件都会在浏览器再次运行。服务器组件没有需要水合的浏览器模块。只有客户端组件及其客户端依赖需要客户端 JavaScript。

## 首次输出必须匹配

传给 `hydrateRoot` 的树，首次输出必须与服务器渲染结果一致。React 会把不匹配视为缺陷；它并不保证检查并修复每个不同的属性。

常见原因包括：

- 在渲染期间调用 `Date.now()`、`Math.random()` 或依赖区域设置的格式化函数。
- 首次渲染时读取 `window`、`localStorage`、媒体查询或视口尺寸。
- 检查 `typeof window` 后渲染不同分支。
- 服务器渲染请求相关数据，而客户端使用了陈旧数据。
- 浏览器在 React 接管前修复了无效的 HTML 嵌套。
- 浏览器扩展或外部脚本修改了标记。

这条规则只约束客户端的**首次**渲染。之后的状态更新当然可以改变 DOM。

## 用两次渲染读取浏览器值

服务器无法知道某个浏览器值时，应先渲染稳定占位内容，再在 Effect 中读取：

```jsx
'use client';

import { useEffect, useState } from 'react';

export default function SavedTheme() {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    setTheme(window.localStorage.getItem('theme') ?? 'light');
  }, []);

  if (theme === null) {
    return <span aria-busy="true">Loading preference…</span>;
  }

  return <span>Theme: {theme}</span>;
}
```

服务器渲染和客户端首次渲染都会产生加载占位内容。Effect 只会在浏览器完成水合后运行，因此后续更新是合法的。

这种做法会产生一次可见的二次渲染。占位内容应尽量保持布局稳定；如果服务器确实需要在首次渲染时知道这项偏好，可以考虑把它放进 Cookie。

## 谨慎使用逃生舱

`suppressHydrationWarning` 可以隐藏一层深度内不可避免的文本或属性差异，例如确实无法一致的时间戳。它不会修复数据流，而且 React 不一定会修补不匹配的内容。

对于从根本上依赖浏览器环境的小组件，也可以禁用服务器渲染，但这样会放弃该子树的初始 HTML。不要把它当作通用的水合错误修复手段。

推荐按以下顺序处理：

1. 让首次输出保持确定性。
2. 把浏览器专属读取移到 Effect 或事件处理器。
3. 条件允许时，显式传入服务器已知数据。
4. 只有边界确实无法消除时才使用逃生舱。

API 与不匹配注意事项见 [`hydrateRoot` 参考](https://react.dev/reference/react-dom/client/hydrateRoot)。
