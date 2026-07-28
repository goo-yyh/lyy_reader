# 客户端组件

客户端组件为 App Router 组件树增加浏览器侧能力。它们可以保存状态、运行 Effect、注册事件处理器、消费 Context，并使用浏览器 API。

这里的名称描述模块边界，而不是首次渲染的位置。首次访问时，Next.js 可以在服务器用客户端组件生成 HTML，再到浏览器水合。它的模块也会发送到浏览器，以便之后的更新在那里执行。

## 声明客户端边界

在客户端模块图起点文件的导入之前写入 `'use client'`：

```tsx
'use client';

import { useState } from 'react';

export default function DisclosureButton() {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      aria-expanded={open}
      onClick={() => setOpen((current) => !current)}
    >
      {open ? 'Hide details' : 'Show details'}
    </button>
  );
}
```

这个文件导入的每个模块都会进入客户端模块图。被导入的组件不需要分别再写一次指令。

这也意味着边界必须经过选择。如果一个大型页面只是因为某个按钮需要状态，就把自身标成 `'use client'`，页面导入的全部模块都可能进入客户端包。通常应提取按钮，让边界保持较小。

## 服务器数据与客户端交互

常见模式是在服务器组件获取可信数据，只把交互式客户端组件需要的安全字段传过去：

```tsx
// page.tsx — a Server Component
import FavoriteToggle from './FavoriteToggle';
import { getProduct } from '@/lib/products';

export default async function ProductPage() {
  const product = await getProduct('42');

  return (
    <main>
      <h1>{product.name}</h1>
      <FavoriteToggle
        productId={product.id}
        initialFavorite={product.isFavorite}
      />
    </main>
  );
}
```

```tsx
// FavoriteToggle.tsx
'use client';

import { useState } from 'react';

export default function FavoriteToggle({
  productId,
  initialFavorite,
}: {
  productId: string;
  initialFavorite: boolean;
}) {
  const [favorite, setFavorite] = useState(initialFavorite);

  return (
    <button
      type="button"
      aria-pressed={favorite}
      onClick={() => setFavorite((current) => !current)}
    >
      {favorite ? 'Remove favorite' : `Favorite ${productId}`}
    </button>
  );
}
```

跨过这条边界的属性必须能由 React 序列化。不要传递数据库客户端、DOM 节点、任意类实例或普通服务器闭包。

本地状态能立即更新界面。要持久化收藏状态，还需要服务器函数或路由处理器等可信修改通道，并在服务器强制执行授权。只更新客户端状态并不等于持久化。

## 练习：显示服务器值

假设服务器数据函数提供访问次数，界面需要在点击后隐藏或显示这个数字。

一个看似直接的做法，是把数据模块导入组件，再为了状态添加 `'use client'`。这样会失败，因为数据模块可能依赖数据库驱动、文件系统或凭据，不能进入客户端模块图。

把读取留在服务器：

```tsx
// HitCounter.tsx — a Server Component
import 'server-only';
import { getVisitCount } from '@/lib/visits';

export default async function HitCounter() {
  const count = await getVisitCount();
  return count.toLocaleString('en-US');
}
```

把切换逻辑留在小型客户端组件：

```tsx
// CensoredValue.tsx
'use client';

import { useState, type ReactNode } from 'react';

export default function CensoredValue({
  children,
}: {
  children: ReactNode;
}) {
  const [revealed, setRevealed] = useState(false);

  return (
    <button
      type="button"
      aria-label={revealed ? 'Hide visit count' : 'Reveal visit count'}
      className={revealed ? undefined : 'censored'}
      onClick={() => setRevealed((current) => !current)}
    >
      {children}
    </button>
  );
}
```

最后在服务器组件中组合二者：

```tsx
// page.tsx — a Server Component
import CensoredValue from './CensoredValue';
import HitCounter from './HitCounter';

export default function HomePage() {
  return (
    <main>
      <h1>Welcome</h1>
      <p>
        You are visitor number{' '}
        <CensoredValue>
          <HitCounter />
        </CensoredValue>
        .
      </p>
    </main>
  );
}
```

`HomePage` 拥有这两个元素。React 在服务器渲染 `HitCounter`，再通过 `children` 插槽传递渲染结果。`CensoredValue` 可以在浏览器重新渲染，却不需要导入或执行服务器模块。

不要在组件渲染过程中用副作用增加持久计数。渲染可能发生在构建、重试、预取或多次请求期间。应当在显式请求或修改边界记录访问，再让组件读取结果。

## 浏览器 API 仍要在正确阶段使用

客户端组件有资格在浏览器执行，但它的首次渲染也可能用于生成服务器 HTML。因此在渲染期间读取 `window` 仍可能失败。浏览器值应当在事件处理器或 Effect 中读取，并让首次输出保持确定。

## Provider 与第三方包

服务器组件不能使用 React Context。应把 Provider 放在客户端组件中，让它接受 `children`，再由服务器布局在尽量靠近消费者的位置渲染。

如果第三方组件使用状态或 Context，却没有声明自己的边界，可以创建一个小型客户端包装组件，并在那里导入该库。这样能避免把更大的服务器树变成客户端代码。

当前边界与组合规则见 [服务器组件与客户端组件](https://nextjs.org/docs/app/getting-started/server-and-client-components)。
