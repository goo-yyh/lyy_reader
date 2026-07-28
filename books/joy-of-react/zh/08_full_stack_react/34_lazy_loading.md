# 延迟加载

延迟加载会把代码推迟到组件第一次渲染时再加载。当大型 Client Component 是可选内容、位于首屏之外，或只有交互后才会出现时，这种方法很有用。

静态导入通常会把模块加入当前 bundle 图：

```js
import MarkdownPreview from './markdown-preview.js';
```

React 的 `lazy` API 会围绕动态导入创建延迟组件：

```js
import { lazy } from 'react';

const MarkdownPreview = lazy(
  () => import('./markdown-preview.js')
);
```

打包器可以把 `markdown-preview.js` 及其依赖拆成另一个客户端分块。React 只有在组件第一次渲染时才会调用加载函数。

## 将 `lazy` 与 Suspense 配合

模块尚不可用时渲染延迟组件会暂停。应在附近提供 fallback：

```jsx
'use client';

import { lazy, Suspense, useState } from 'react';

const MarkdownPreview = lazy(
  () => import('./markdown-preview.js')
);

export default function Editor() {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setShowPreview((current) => !current)}
      >
        {showPreview ? 'Hide preview' : 'Show preview'}
      </button>

      {showPreview && (
        <Suspense fallback={<PreviewSkeleton />}>
          <MarkdownPreview />
        </Suspense>
      )}
    </>
  );
}
```

第一次点击时，分块下载和执行期间可能显示 fallback。React 会缓存加载 Promise 和解析得到的组件，因此隐藏后再次显示，通常不会重新加载模块。

还要使用错误边界。分块请求失败属于拒绝，而不是无限等待：

```jsx
<ErrorBoundary fallback={<PreviewLoadError />}>
  <Suspense fallback={<PreviewSkeleton />}>
    <MarkdownPreview />
  </Suspense>
</ErrorBoundary>
```

## 导出要求

`lazy` 渲染模块的 `default` 导出：

```jsx
// markdown-preview.js
export default function MarkdownPreview() {
  return <article />;
}
```

若要使用具名导出，应转换导入模块：

```js
const Chart = lazy(() =>
  import('./charts.js').then((module) => ({
    default: module.Chart,
  }))
);
```

延迟组件应声明在模块作用域，而不是另一个组件内部：

```jsx
// Wrong: creates a new component type and can reset state.
function Editor() {
  const Preview = lazy(() => import('./preview.js'));
  return <Preview />;
}
```

导入路径应能够由构建工具静态分析。明确路径能让它判断要创建哪个分块。框架专用动态导入 API 可能还有额外限制。

## 选择有价值的边界

合适的目标包括：

- 可能永远不会打开的模态框。
- 图表或富文本编辑器包。
- 不在主要流程中的管理面板。
- 位于初始视口下方的大型可视化。

不要延迟加载每一个小组件。每个额外分块都会增加请求、调度和 fallback 复杂度。首次有用视图必需的组件，放在初始 bundle 中可能更快。

延迟加载是一项需要测量的假设：

1. 记录路由传输和执行的 JavaScript。
2. 找出大型可选模块及其导入链。
3. 在有意义的交互或边界后拆分。
4. 重新测量加载、交互延迟和缓存行为。
5. 测试分块失败和慢速连接。

## 与服务器渲染的关系

延迟加载主要控制 Client Component 代码。框架仍可以在服务器预渲染 Client Component 的初始 HTML，同时把它的 JavaScript 放进独立客户端分块。

它与流式传输不同：

- **流式传输**避免缓慢的服务器渲染内容阻塞整个 HTML 响应。
- **延迟加载**推迟客户端 JavaScript。
- **Server Components**完全不向浏览器发送实现代码。

这些工具可以组合，但解决的是不同瓶颈。首先判断延迟来自服务器数据、浏览器代码，还是两者都有。

图片、iframe 和其他资源也有原生延迟加载机制。例如：

```html
<img
  src="/animals/panda.jpg"
  alt="A panda eating bamboo"
  loading="lazy"
  width="800"
  height="600"
/>
```

应预留尺寸来防止布局偏移，也不要延迟加载最可能成为页面最大内容绘制的图片。

参阅 React 官方 [`lazy` 参考](https://react.dev/reference/react/lazy)。
