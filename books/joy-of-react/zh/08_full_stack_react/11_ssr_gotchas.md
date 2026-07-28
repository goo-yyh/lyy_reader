# 服务器渲染陷阱

服务器渲染会在没有浏览器 DOM 的环境里计算组件。客户端组件也可以参加首次渲染，所以 `'use client'` 不会让 `window`、`document` 或 `localStorage` 在渲染期间变得可用。

两条规则可以避免大多数 SSR 问题：

1. 浏览器专属能力必须在仅限浏览器的阶段使用。
2. 服务器输出必须与客户端首次输出一致。

## 持久化的浏览器状态

下面的初始化器在服务器渲染时不安全：

```tsx
const [count, setCount] = useState(() => {
  return Number(window.localStorage.getItem('count') ?? 0);
});
```

服务器没有 `window`。使用 `typeof window` 保护调用虽然能避免异常，却可能在浏览器读出不同计数时造成水合不匹配。

应当使用确定的首次状态，并在水合后读取存储：

```tsx
'use client';

import { useEffect, useState } from 'react';

export default function PersistentCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem('count');
    setCount(saved === null ? 0 : Number(saved));
  }, []);

  useEffect(() => {
    if (count !== null) {
      window.localStorage.setItem('count', String(count));
    }
  }, [count]);

  if (count === null) {
    return (
      <button type="button" disabled aria-busy="true">
        Loading count…
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setCount((current) => current + 1)}
    >
      Count: {count}
    </button>
  );
}
```

服务器与浏览器首次渲染都会产生禁用的占位按钮。Effect 读取浏览器存储后，再通过普通状态更新渲染保存的值。

如果这项偏好会影响整个初始页面，把安全表示存进 Cookie 可能更合适。服务器可以读取 Cookie，直接渲染正确的首次状态，不需要二次渲染。

## 不确定的渲染输出

下面这些值经常在服务器渲染与水合之间发生变化：

- 当前时间与随机数。
- 由运行环境隐式选择的区域设置或时区。
- 视口尺寸、媒体查询结果与设备能力。
- 在两个不同时刻分别获取的数据。

如果某个值代表同一次请求，应由服务器生成并通过属性传递。实时钟表应先渲染稳定占位内容，再在 Effect 中启动。标签与输入需要的随机标识符，应使用 React 的 `useId`，而不是 `Math.random()`。

`suppressHydrationWarning` 只能为一层深度内无法避免的文本或属性差异提供逃生舱。能通过设计消除的不匹配，不应被它隐藏。

## 无效 HTML

浏览器会在 React 水合前修复无效嵌套。例如，写在 `<p>` 里的 `<div>` 不会保持原样。React 最终看到的 DOM 树就会与服务器预期不同。

应使用语义化 HTML，并验证嵌套。控制台组件栈通常指向不匹配附近，但真正无效的祖先可能位于更高层。

## 依赖浏览器的第三方模块

某些包会在模块初始化时读取 `window`，此时任何组件 Effect 都还没有机会运行。把它们的组件包进 Effect 已经太迟，因为导入早已执行。

如果一个小组件从根本上无法在服务器渲染，应把它隔离在仅限客户端的动态导入之后：

```tsx
'use client';

import dynamic from 'next/dynamic';

const BrowserMap = dynamic(() => import('./BrowserMap'), {
  ssr: false,
  loading: () => <p>Loading map…</p>,
});

export default function MapPanel() {
  return <BrowserMap />;
}
```

这种方式会放弃该小组件的服务器 HTML，所以边界应保持狭窄。如果小组件包含重要的初始内容，应优先选择支持 SSR 的库。

## Effect 与布局 Effect

Effect 不会在服务器渲染期间运行，因此适合订阅与浏览器同步，却不适合获取生成有效初始 HTML 所必需的数据。

`useLayoutEffect` 同样无法在服务器运行。如果组件必须等布局 Effect 测量 DOM 后才能正常显示，就应提供稳定的服务器布局、渲染占位内容，或把该组件从 SSR 中隔离出去。

## 调试顺序

SSR 或水合失败时：

1. 同时阅读服务器终端与浏览器控制台。
2. 把警告缩小到最小组件。
3. 比较服务器源代码与客户端首次渲染，而不是 Effect 运行后的 DOM。
4. 在渲染路径与模块顶层搜索浏览器 API、时间、随机值和区域敏感工作。
5. 验证 HTML 嵌套。
6. 检查浏览器扩展或外部脚本是否修改页面。
7. 先修复数据流，再考虑隐藏警告或使用 `ssr: false`。

生产构建可能暴露开发行为掩盖的边界问题。最后应运行 `npm run build`，并测试构建后的服务器。

匹配保证与逃生舱见 [`hydrateRoot` 参考](https://react.dev/reference/react-dom/client/hydrateRoot)。
