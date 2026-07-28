# 在 Next.js 中使用 Suspense

App Router 在两个实用层级暴露 Suspense：

- `loading.tsx` 创建路由段加载状态。
- 显式 `<Suspense>` 边界控制更小的子树。

当页面既需要立即响应导航，又需要更精确的展示顺序时，可以同时使用两者。

## 路由级加载界面

把 `loading.tsx` 放在路由 `page.tsx` 旁边：

```text
app/
└── shop/
    └── [categorySlug]/
        ├── loading.tsx
        ├── error.tsx
        └── page.tsx
```

```tsx
// app/shop/[categorySlug]/loading.tsx
export default function Loading() {
  return <ProductGridSkeleton />;
}
```

Next.js 会自动把页面和嵌套内容放在 Suspense 边界后。加载界面可以被预取，因此前往动态路由时能够立即响应，同时服务器继续准备页面。共享的父级 layout 保持可见和可交互。

这个 fallback 应当轻量且布局稳定，不要重复页面中的慢工作。

## 组件级流式传输

路由级骨架屏可能隐藏太多内容。可以把慢工作移入异步 Server Component，并在数据访问附近包裹边界：

```tsx
// app/shop/[categorySlug]/page.tsx
import { Suspense } from 'react';

async function ProductResults({ categorySlug }) {
  const products = await getProductsForCategory(categorySlug);
  return <ProductGrid products={products} />;
}

export default async function CategoryPage({ params }) {
  const { categorySlug } = await params;

  return (
    <main>
      <CategoryHeader categorySlug={categorySlug} />
      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductResults categorySlug={categorySlug} />
      </Suspense>
    </main>
  );
}
```

在当前 Next.js 中，`params` 和其他 Request API 都是异步的。维护旧代码时应检查实际安装版本。

尽量把边界放在未缓存或请求时工作的附近。如果 layout 在抵达 page 之前就等待缓慢的运行时数据，同一路由段的 `loading.tsx` 仍可能被阻塞。

## Cache Components

启用 `cacheComponents: true` 后，Next.js 会强制区分：

- 预渲染期间能够完成的工作进入静态外壳。
- 可复用的异步工作可以选择 `"use cache"`。
- 未缓存或请求时工作必须位于 Suspense 后面。

```tsx
import { Suspense } from 'react';
import { cookies } from 'next/headers';

async function AccountMenu() {
  const session = (await cookies()).get('session')?.value;
  return <Menu session={session} />;
}

export default function Header() {
  return (
    <header>
      <Logo />
      <Suspense fallback={<MenuSkeleton />}>
        <AccountMenu />
      </Suspense>
    </header>
  );
}
```

未启用 Cache Components 时，Suspense 仍能流式发送异步 Server Component，但要采用旧缓存与路由配置规则。不要混合两套模型的示例而不说明目标模型。

## 错误边界

为路由段中的未捕获错误添加 `error.tsx`：

```tsx
// app/shop/[categorySlug]/error.tsx
'use client';

import { useEffect } from 'react';

export default function ErrorView({ error, reset }) {
  useEffect(() => {
    reportError(error);
  }, [error]);

  return (
    <section role="alert">
      <h2>We could not load this category</h2>
      <button type="button" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
```

`error.tsx` 必须是 Client Component。`reset()` 会尝试重新渲染受保护的路由段。

某个路由段中的错误边界无法捕获该段自身 layout 抛出的错误，因为边界嵌套在 layout 内。应把边界放到父级路由段，或者使用 `app/global-error.tsx` 处理根 layout。全局错误组件必须提供自己的 `<html>` 和 `<body>`。

验证失败或记录缺失等预期问题应明确表示。缺失资源使用 `notFound()`，Server Action 返回结构化错误；错误边界应保留给未捕获异常。

## 避免常见错误

- `loading.tsx` 不会让慢工作自动缓存。
- `<Suspense>` 不会把基于 effect 的客户端获取变成可暂停的获取。
- 在根节点只放一个边界，可能隐藏有用的共享界面。
- 过多微小边界可能产生干扰性的展示抖动。
- 未预留稳定尺寸的 fallback 会增加布局偏移。
- 部署基础设施仍可能缓冲流式响应。

使用生产构建、限速连接、直接访问和客户端导航进行验证。

参阅当前 Next.js 的[链接与导航](https://nextjs.org/docs/app/getting-started/linking-and-navigating)、[数据获取](https://nextjs.org/docs/app/getting-started/fetching-data)和[错误处理](https://nextjs.org/docs/app/getting-started/error-handling)指南。
