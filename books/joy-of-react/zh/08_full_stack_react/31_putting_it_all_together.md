# 组合所有机制

现代服务器渲染组合了多个彼此独立的概念：

- **服务器渲染**在浏览器之外生成 HTML。
- **流式传输**分块发送响应。
- **Suspense**定义未完成工作可以被 fallback 替换的位置。
- **Server Components**让服务器专用模块和数据访问不进入客户端 bundle。
- **选择性 hydration**让 React 可以在代码和流式内容陆续可用时，优先处理交互式 Client Component。

理解这些概念之间的边界，能够避免“Suspense 让查询更快”或“Server Component 不使用 JavaScript”之类的误导性说法。

## 一次请求，多个阶段

假设商品页面有一个快速 Header 和缓慢的推荐区域：

```tsx
import { Suspense } from 'react';

export default function ProductPage() {
  return (
    <>
      <ProductHeader />
      <Suspense fallback={<RecommendationSkeleton />}>
        <Recommendations />
      </Suspense>
    </>
  );
}
```

服务器可以：

1. 渲染 Header 和 fallback。
2. 发送该外壳，但不结束响应。
3. 继续执行推荐查询。
4. 渲染完成的边界。
5. 流式发送后续分块。

与此同时，浏览器可以绘制外壳、下载 Client Component 代码，并对交互区域进行 hydration。慢查询与原本只能排在它后面的工作发生重叠。

## Server Component 与 Client Component

Server Component 在服务器执行，并发送其产物的序列化表示。它的实现代码不会包含在浏览器 bundle 中。

Client Component 默认仍会参与初始服务器渲染产物，但必须等它的 JavaScript 到达浏览器后才能交互。

由此可以得到一套重要的优化顺序：

1. 在可行时，把非交互式数据和格式化留在 Server Component。
2. 把 Client Component 边界缩小到交互真正需要的范围。
3. 延迟加载不是立即需要的重型 Client Component。
4. 把缓慢的服务器工作放在有意义的 Suspense 边界后流式发送。

流式传输减少服务器渲染阻塞；延迟加载减少或推迟客户端 JavaScript。它们分别针对请求的不同一侧。

## 并行处理独立区域

并列边界允许独立工作分别完成：

```tsx
export default function Dashboard() {
  return (
    <main>
      <Suspense fallback={<SalesSkeleton />}>
        <Sales />
      </Suspense>
      <Suspense fallback={<InventorySkeleton />}>
        <Inventory />
      </Suspense>
    </main>
  );
}
```

如果两个区域应该作为一个连贯视图一起出现，就改用一个边界。技术上最快的展示顺序，不一定提供最清晰的视觉体验。

避免在父组件内意外串行化工作：

```tsx
// Sequential
const sales = await getSales();
const inventory = await getInventory();
```

应当同时启动独立操作，或让独立异步组件在并列边界后分别开始。

## 加入错误恢复

每个慢边界都应有失败方案：

```text
pending -> Suspense fallback
fulfilled -> real content
rejected -> error boundary
```

fallback 应预留稳定空间；在重试安全时提供重试；记录原始服务器错误。不要向客户端泄露数据库或凭据细节。

## 基础设施也是功能的一部分

只有运行时、适配器、代理、压缩层和浏览器都保留渐进交付时，流式传输才有效。应在限速连接下测试生产部署。

某些爬虫或静态消费者可能等待完整 HTML。这不妨碍浏览器获益，但说明性能评估必须针对预期客户端。

最终目标不是制造最多的边界，而是设计明确的关键路径：有用结构尽早到达，独立工作彼此重叠，错误局部隔离，并且只有必要的 JavaScript 需要 hydration。
