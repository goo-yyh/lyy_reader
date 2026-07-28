# 渲染与缓存策略

“服务器渲染”说明 React 在哪里创建 HTML，却没有说明工作**何时**发生，以及结果会被复用**多久**。这些是彼此独立的决策。

## 预渲染

预渲染路由会在某个具体请求到来之前完成渲染，常见时机是生产构建期间。生成的 HTML 可以保存起来，再从缓存或 CDN 提供。

当许多用户都能共享相同内容时，预渲染是很好的默认方案：

- 文档与营销页面。
- 数据不常变化的商品页面。
- 博客文章与公开资料页。

主要取舍是新鲜度。底层数据变化后，需要通过部署或重新验证产生新结果。

## 动态渲染

动态路由会响应具体请求进行渲染。输出依赖仅在请求时存在的信息时，应使用这种方式：

- 身份验证或授权。
- 请求 Cookie 或请求头。
- 每次请求都必须保持最新的数据。
- 无法提前枚举参数的路由。

在 Next.js App Router 中，读取 `cookies()` 等请求 API 会显式建立这种依赖：

```tsx
import { cookies } from 'next/headers';

export default async function AccountPage() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get('session-id')?.value;
  const account = await getAccount(sessionId);

  return <h1>Welcome, {account.name}</h1>;
}
```

动态渲染不等于客户端渲染。服务器仍然可以发送完整 HTML 与 RSC 载荷；区别在于它们是针对当前请求计算的。

## 重新验证

许多路由的内容可以缓存，却不能永久不变。重新验证允许框架复用先前结果，并在某个时间间隔后或应用事件发生时替换、失效这些结果。

Next.js 扩展了 `fetch`，提供显式的数据缓存控制：

```tsx
export default async function ProductPage() {
  const response = await fetch('https://example.com/api/product/42', {
    next: { revalidate: 3600, tags: ['product-42'] },
  });
  const product = await response.json();

  return <h1>{product.name}</h1>;
}
```

这个请求可以复用至多一小时；某次修改知道商品已经变化时，也可以按标签使它失效。不同托管环境可能把缓存实现在本机或共享服务中，因此必须在实际部署环境验证行为。

不要继续依赖“服务器里的每个 `fetch` 默认都会缓存”这条旧结论。在当前 App Router 中，缓存是请求选项或框架配置明确决定的属性。`cache: 'no-store'` 请求新数据，`cache: 'force-cache'` 则明确启用持久缓存。

## 流式渲染

流式渲染改变的是发送顺序，而不是数据新鲜度。React 可以先发送已经完成的外壳，把较慢子树留在 Suspense 边界之后。预渲染与动态渲染路由都能使用这种能力：

```tsx
import { Suspense } from 'react';

export default function DashboardPage() {
  return (
    <main>
      <h1>Dashboard</h1>
      <Suspense fallback={<p>Loading activity…</p>}>
        <RecentActivity />
      </Suspense>
    </main>
  );
}
```

有意义的后备界面能让用户知道导航已经成功，同时等待服务器完成缓慢区域。

## Next.js 16 的 Cache Components

Next.js 16 还通过 `cacheComponents: true` 提供了**可选启用**的 Cache Components 模型。在这个模型中，运行时数据位于 Suspense 边界之后，可复用工作可以使用 `use cache` 指令标记。

它不只是默认缓存模型的新名称。启用后，路由分析以及动态工作参与预渲染的方式都会改变。一个项目内应保持一种清晰的心智模型；启用该选项时，应遵循 [Cache Components 文档](https://nextjs.org/docs/app/getting-started/cache-components)。

## 实用决策顺序

对每条路由依次询问：

1. 所有用户能否共享相同输出？
2. 输出最多允许陈旧多久？
3. 哪些值只存在于当前请求？
4. 哪些缓慢子树可以独立流式发送？
5. 每层缓存存在哪里，又如何失效？

同一个页面可以组合多种策略。共享布局可以预渲染，商品数据可以定期重新验证，账户控件可以按请求渲染，缓慢的推荐面板则可以稍后流式送达。

默认模型的当前行为见 [Next.js 缓存指南](https://nextjs.org/docs/app/guides/caching-without-cache-components)。
