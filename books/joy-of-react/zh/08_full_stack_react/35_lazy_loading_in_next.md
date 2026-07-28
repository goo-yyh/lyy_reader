# 在 Next.js 中延迟加载

Next.js 支持 `React.lazy`，同时提供 `next/dynamic` 这个把动态导入与加载行为组合起来的便捷 API。

```tsx
'use client';

import dynamic from 'next/dynamic';

const Chart = dynamic(
  () => import('./chart'),
  {
    loading: () => <ChartSkeleton />,
  }
);
```

导入加载函数必须明确声明，Next.js 才能把模块与生成的分块关联并预加载它。`dynamic()` 调用应保持在模块作用域。

## 主要目标是 Client Components

Server Components 会作为服务器模块图的一部分自动拆分。App Router 中的延迟加载，主要用于减少 Client Component 和浏览器专用库的 JavaScript。

```tsx
'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';

const SettingsPanel = dynamic(
  () => import('./settings-panel')
);

export default function AccountMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Settings
      </button>
      {open && <SettingsPanel />}
    </>
  );
}
```

当 Server Component 动态导入 Client Component 时，目前并不保证自动完成客户端代码拆分。如果拆分行为很重要，应把 `dynamic()` 边界放进 Client Component，并检查实际生成的 bundle。

## 只在必要时禁用预渲染

Client Component 默认会在服务器预渲染。如果某个浏览器专用依赖在模块初始化时访问 `window`，可能需要：

```tsx
'use client';

import dynamic from 'next/dynamic';

const BrowserMap = dynamic(
  () => import('./browser-map'),
  {
    ssr: false,
    loading: () => <MapSkeleton />,
  }
);
```

`ssr: false` 只能从 Client Component 使用，不允许放在 Server Component 中。

该选项会从服务器渲染 HTML 中移除组件的真实内容。应把它视为兼容性边界，而不是修复 hydration 错误的默认手段。尽量选择服务器安全的模块，或者把浏览器 API 访问移入 effect。

## 具名导出

从模块 Promise 中选择具名导出：

```ts
const SalesChart = dynamic(() =>
  import('./charts').then((module) => module.SalesChart)
);
```

## 在交互点加载库

不是每个动态导入都必须生成组件：

```tsx
'use client';

import { useState } from 'react';

export default function SearchBox({ items }) {
  const [results, setResults] = useState([]);

  async function handleChange(event) {
    const query = event.currentTarget.value;

    if (!query) {
      setResults([]);
      return;
    }

    const { default: Fuse } = await import('fuse.js');
    const fuse = new Fuse(items, { keys: ['name'] });
    setResults(fuse.search(query));
  }

  return (
    <>
      <input type="search" onChange={handleChange} />
      <SearchResults results={results} />
    </>
  );
}
```

搜索库只有在真正需要后才会请求。对于快速输入，应缓存模块 Promise 或对工作做防抖，避免重复计算。

## 选择 `dynamic` 还是 `React.lazy`

需要 `loading` 选项或 `ssr: false` 行为时，使用 `next/dynamic`。当多个延迟组件应该成组展示，或者希望代码不依赖具体框架时，使用 `React.lazy` 和显式 Suspense 边界。

两种方式都需要：

- 有意义的加载状态。
- 处理分块失败的错误边界。
- 稳定的布局尺寸。
- 对真实客户端 bundle 和交互的测量。

参阅当前 Next.js [延迟加载指南](https://nextjs.org/docs/app/guides/lazy-loading)。行为与版本有关，尤其是跨越 Server Component 和 Client Component 边界时。
