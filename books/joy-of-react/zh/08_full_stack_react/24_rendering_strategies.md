# 渲染策略

“服务器渲染”并没有说明服务器在什么时候生成结果，也没有说明结果会复用多久。应把三个决定分开：

1. **渲染时机：**在请求之前，还是请求到达时。
2. **复用方式：**不缓存、按时间缓存，还是按需失效。
3. **交付方式：**一次返回完整响应，还是逐步流式发送。

同一路由可以同时拥有预渲染外壳、缓存数据和请求时个性化区域。

## 预渲染与请求时渲染

预渲染会在某个具体请求之前创建产物，可以发生在构建期间，也可以发生在重新验证期间。结果能够快速返回并在请求之间共享。

请求时渲染会在请求到达后执行。读取请求 Cookie、请求头或真正实时的数据时，需要这种方式。

开发模式为快速迭代而优化，可能掩盖缓存行为。验证渲染策略时，应使用生产构建并检查路由汇总。

## 当前 Next.js 的两套缓存模型

Next.js 不同版本的渲染与缓存默认值发生过变化。首先检查安装版本和 `next.config.*`。

### 已启用 Cache Components

Next.js 16 提供一套可选启用的模型：

```js
// next.config.mjs
const nextConfig = {
  cacheComponents: true,
};

export default nextConfig;
```

在这套模型中：

- 页面默认是动态的。
- Next.js 仍会把组件树中能够同步完成的部分预渲染为静态外壳。
- 未缓存的异步工作和请求时 API 必须放在 `<Suspense>` 后面。
- 对需要复用并包含在外壳中的函数或组件添加 `"use cache"`。
- 旧的 `dynamic`、`revalidate` 和 `fetchCache` 等路由导出由 `"use cache"` 和 `cacheLife` 取代。

```jsx
import { Suspense } from 'react';
import { cacheLife } from 'next/cache';
import { connection } from 'next/server';

async function ProductDetails({ id }) {
  'use cache';
  cacheLife('hours');

  const product = await db.product.findUnique({ where: { id } });
  return <ProductCard product={product} />;
}

async function RequestTimestamp() {
  await connection();
  return <time>{new Date().toISOString()}</time>;
}

export default function Page() {
  return (
    <>
      <Suspense fallback={<ProductSkeleton />}>
        <ProductDetails id="featured" />
      </Suspense>
      <Suspense fallback={<span>Preparing timestamp…</span>}>
        <RequestTimestamp />
      </Suspense>
    </>
  );
}
```

缓存函数的参数类型应保持可序列化。普通 `"use cache"` 作用域不能直接读取 `cookies()` 和 `headers()` 等请求 API；应在外部读取，并且只有在该值适合缓存时，才把必要值作为参数传入。

参阅 [Cache Components](https://nextjs.org/docs/app/getting-started/partial-prerendering) 和 [`use cache`](https://nextjs.org/docs/app/api-reference/directives/use-cache)。

### 未启用 Cache Components

未启用 `cacheComponents` 时，之前的 App Router 模型仍然可用。在当前 Next.js 版本中，`fetch` 默认不会持久缓存；需要明确选择：

```jsx
const response = await fetch('https://api.example.com/products', {
  cache: 'force-cache',
});
```

按时间重新验证：

```jsx
const response = await fetch('https://api.example.com/products', {
  next: { revalidate: 3600 },
});
```

请求时数据：

```jsx
const response = await fetch('https://api.example.com/stock', {
  cache: 'no-store',
});
```

在这套模型中，路由段导出仍然可用：

```jsx
export const dynamic = 'force-dynamic';
```

应谨慎使用覆盖整条路由的配置。逐项配置缓存通常更容易解释混合路由。准确行为见[旧缓存模型指南](https://nextjs.org/docs/app/guides/caching-without-cache-components)。

## 动态路由段

`app/products/[id]/page.jsx` 这样的动态路径，并不表示所有取值都必须在请求时渲染。如果有限集合可以提前获知，就从 `generateStaticParams` 返回它：

```jsx
export async function generateStaticParams() {
  const products = await listProducts();

  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);

  return <ProductCard product={product} />;
}
```

执行 `next build` 时，Next.js 会先调用 `generateStaticParams`，再渲染对应页面。当前 Next.js 中，页面里的 `params` 是异步的。

还要决定构建时未返回的 ID 应该如何处理。在旧模型中，`dynamicParams = false` 会把路由限制为已经生成的值：

```jsx
export const dynamicParams = false;
```

启用 Cache Components 后，动态路由规则不同：`generateStaticParams` 必须至少返回一个值，Next.js 才能验证该路由。采用旧的空数组模式之前，应查看当前的 [`generateStaticParams` 参考](https://nextjs.org/docs/app/api-reference/functions/generate-static-params)。

## 渲染不等于持久化

缓存渲染产物，不会把本地文件或进程变量变成持久存储。请求时路由仍可能运行在临时实例上；预渲染路由也可以在重新验证时读取持久数据库。

应根据正确性选择存储：

- 应用状态使用数据库或持久键值存储。
- 可复用的派生数据或渲染产物使用框架缓存。
- 单次服务器渲染内的去重使用 `React.cache`。
- 不需要服务器读取的设备偏好使用浏览器存储。

这些层解决不同问题，也有不同的失效边界。

## 验证策略

使用生产环境证据：

1. 运行 `next build`，检查每条路由是静态还是动态。
2. 启动构建并进行多次请求。
3. 在安全测试环境中记录数据源调用。
4. 在重新验证和新部署之后测试。
5. 通过限速连接验证流式 fallback。
6. 每次升级 Next.js 后重新验证。

不要根据开发模式推断生产数据新鲜度。缓存意图应明确表达，并记录项目是否启用了 Cache Components。
