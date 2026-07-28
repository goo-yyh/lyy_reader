# 选择加载策略

假设电商路由 `/shop/[categorySlug]` 会从数据库读取商品：

```ts
export async function getProductsForCategory(categorySlug: string) {
  return db.product.findMany({
    where: {
      categories: {
        some: { slug: categorySlug },
      },
    },
  });
}
```

数据源可能缓慢，也可能失败。正确的加载策略取决于数据在哪里使用、多久变化一次，以及浏览器交互是否需要持续更新它。

## 策略一：阻塞整条路由

异步页面可以直接等待查询：

```tsx
export default async function CategoryPage({ params }) {
  const { categorySlug } = await params;
  const products = await getProductsForCategory(categorySlug);

  return <ProductGrid products={products} />;
}
```

这种方式简单，并能生成服务器渲染内容。不过，如果没有路由加载状态，服务器工作期间的导航可能看起来没有响应。

## 策略二：在 Client Component 中获取

当浏览器拥有交互时，客户端数据方案仍然很有价值：

- 轮询或实时更新。
- 乐观修改。
- 离线行为。
- 无限滚动。
- 不应该触发导航的纯客户端筛选。
- 已挂载视图之间共享客户端缓存。

代价是：初始数据可能要等 JavaScript 完成 hydration 并再发一次请求后才出现。如果所用库支持预加载或脱水数据，可以借助服务器渲染 HTML 缓解这一问题。

这不是过时方案。它解决的是与 Server Component 数据获取不同的生命周期。

## 策略三：流式发送服务器渲染内容

在 App Router 中创建路由级 fallback：

```tsx
// src/app/shop/[categorySlug]/loading.tsx
export default function Loading() {
  return <ProductGridSkeleton />;
}
```

Next.js 会把页面放在 Suspense 边界后面。共享 layout 可以立即显示，Server Component 准备好后再流式发送商品网格。

如果需要更精确的控制，把慢工作移动到子组件：

```tsx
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

Header 不再等待商品查询。查询仍在服务器执行，结果作为流式响应的一部分到达。

## 添加失败处理

`loading.tsx` 不处理被拒绝的数据。为路由段添加错误边界：

```tsx
// src/app/shop/[categorySlug]/error.tsx
'use client';

export default function ErrorView({ error, reset }) {
  return (
    <section role="alert">
      <h2>Products could not be loaded</h2>
      <p>Try again, or choose another category.</p>
      <button type="button" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
```

应使用错误报告系统记录服务器端错误。生产环境发送到浏览器的 Server Component 错误会被有意隐藏细节。

## 明确决定缓存

流式传输改变的是“界面何时到达”，并不定义数据新鲜度。

启用 Cache Components 时，让最新的请求时工作留在 Suspense 后面；需要复用的工作则用 `"use cache"` 和 `cacheLife` 标记。

未启用 Cache Components 时，使用旧缓存模型中的 API 配置每一次 `fetch` 或数据库查询。

把选择记录在数据函数附近：

```text
product catalog: cached, invalidated after catalog mutations
inventory: request-time, never reused across requests
recommendations: cached briefly per category
```

最佳结果往往组合多种策略：初始视图由服务器渲染并流式发送，之后高度交互的更新交给客户端数据方案。

参阅当前 Next.js 的[数据获取](https://nextjs.org/docs/app/getting-started/fetching-data)和[加载界面](https://nextjs.org/docs/app/getting-started/linking-and-navigating)指南。
