# React 服务器组件

React 服务器组件让 React 树的一部分在浏览器之外执行。它们可以读取可信数据，在渲染期间等待异步工作，并返回界面，而不把组件实现发送进客户端包。

这个能力需要框架集成，因为打包器与路由器必须理解服务器和客户端模块边界。在 Next.js App Router 中，页面与布局默认都是服务器组件。

## 读取服务器数据的组件

服务器组件可以直接访问数据层：

```tsx
import 'server-only';
import { db } from '@/lib/db';
import FavoriteButton from './FavoriteButton';

export default async function ProductList() {
  const products = await db.product.findMany({
    orderBy: { name: 'asc' },
  });

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          <span>{product.name}</span>
          <FavoriteButton productId={product.id} />
        </li>
      ))}
    </ul>
  );
}
```

这个组件能写成 `async`，因为它运行在服务器组件环境中。数据库模块及其凭据不会进入浏览器包。导入 `server-only` 后，如果它被意外导入客户端模块，构建阶段就会报错。

服务器组件不能使用状态、Effect、浏览器 API 或事件处理器。交互按钮应当放在客户端组件中：

```tsx
'use client';

import { useState } from 'react';

export default function FavoriteButton({
  productId,
}: {
  productId: string;
}) {
  const [favorite, setFavorite] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={favorite}
      onClick={() => setFavorite((current) => !current)}
    >
      {favorite ? 'Favorited' : `Favorite ${productId}`}
    </button>
  );
}
```

`'use client'` 标记的是一个**模块边界**。该文件及其全部导入都会成为客户端模块图的一部分。它并不表示组件不会出现在服务器生成的 HTML 里；首次访问时，Next.js 可以预渲染客户端组件，再在之后水合。

不存在用于声明服务器组件的 `'use server'` 指令。`'use server'` 用于标记服务器函数，作用完全不同。

## RSC 与 SSR 分工不同

在服务器上，Next.js 大致执行两项相互关联的工作：

1. 服务器组件渲染为 RSC 载荷。载荷包含它们的渲染结果、客户端组件模块引用以及序列化后的属性。
2. 框架再用 RSC 载荷和客户端组件为首次访问生成 HTML。

在浏览器里：

1. HTML 先提供立即可见但尚未交互的界面。
2. RSC 载荷帮助 React 协调整棵组件树。
3. 客户端组件 JavaScript 水合需要交互的区域。

之后发生客户端导航时，路由器可以请求新的 RSC 载荷，并把它合并进当前树，同时保留未受影响的客户端组件状态。

## 如何选择边界

组件需要执行以下工作时，适合使用服务器组件：

- 读取数据库、文件或内部服务。
- 使用密钥或特权凭据。
- 避免把庞大的非交互依赖发送到浏览器。
- 在没有客户端状态的情况下渲染静态或流式内容。

组件需要以下能力时，应使用客户端组件：

- 状态、事件处理器或 Effect。
- 浏览器 API。
- 依赖客户端能力的自定义 Hook。
- 作为 React Context 的提供者或消费者。

应尽量把 `'use client'` 边界放到组件树较低的位置。页面可以保持为服务器组件，只导入一个小型交互搜索框。如果把页面本身标成客户端代码，它的所有导入都会进入客户端模块图。

## 可序列化属性

从服务器组件传给客户端组件的值，必须能由 React 序列化。字符串、数字、布尔值、数组、普通数据对象以及受支持的内置值通常合适；任意类实例、DOM 节点、数据库客户端和普通函数闭包则不合适。

序列化也是安全边界。组件只需要一个标签时，不要把整条数据库记录传过去。只选择并发送最少的安全字段：

```tsx
const account = await db.account.findUniqueOrThrow({
  where: { id: accountId },
  select: { displayName: true, plan: true },
});

return <AccountBadge account={account} />;
```

在服务器执行并不代表渲染结果保密。作为属性返回或显示在界面上的任何内容，都能被用户检查。

## 通过插槽交错组合

客户端组件不能导入服务器组件模块，再到浏览器里执行它。不过，服务器组件可以先渲染服务器内容，再通过 `children` 等插槽把结果交给客户端组件：

```tsx
// Modal.tsx
'use client';

import { useState } from 'react';

export default function Modal({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Open cart
      </button>
      {open && <dialog open>{children}</dialog>}
    </>
  );
}
```

```tsx
// page.tsx — a Server Component
import Cart from './Cart';
import Modal from './Modal';

export default function Page() {
  return (
    <Modal>
      <Cart />
    </Modal>
  );
}
```

`Page` 拥有这两个元素。服务器先渲染 `Cart`，RSC 载荷再描述结果应当放在交互式 `Modal` 的什么位置。`Modal` 更新本地状态时，会复用已经收到的 `children`，而不是在浏览器执行 `Cart`。

## 收益与代价

服务器组件可以：

- 从客户端 JavaScript 中移除非交互组件代码与仅限服务器使用的依赖。
- 在靠近数据源的位置获取数据，避免客户端请求瀑布。
- 把服务器工作流式送进 React 树。
- 把特权操作留在服务器边界之后。

它也会带来约束：

- 跨边界数据必须可序列化。
- 服务器与客户端模块图必须保持清晰。
- 再次执行服务器渲染仍然需要一次网络往返。
- 缓存和请求时行为取决于框架与部署方式。

目标并不是让服务器组件数量最大化，而是把权限、数据访问与交互放进正确的环境。

进一步阅读 [React 服务器组件参考](https://react.dev/reference/rsc/server-components) 与 [Next.js 组合指南](https://nextjs.org/docs/app/getting-started/server-and-client-components)。
