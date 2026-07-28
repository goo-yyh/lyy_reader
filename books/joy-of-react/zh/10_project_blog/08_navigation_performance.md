# 导航性能

导航速度不只取决于服务端执行时间。一次客户端过渡可能包括路由发现、预取策略、网络延迟、服务端组件渲染、payload 传输、JavaScript 加载和交互岛水合。

首先要确认目标是静态还是动态路由。当前 Next.js 的 [Link 文档](https://nextjs.org/docs/app/api-reference/components/link)为它们定义了不同的默认预取行为：

- 静态路由的链接进入视口时会完整预取；
- 动态路由会跳过预取，或者只预取到最近的 `loading.tsx` 边界；
- `prefetch={true}` 会请求任意类型的完整路由；
- `prefetch={false}` 会禁用视口预取和悬停预取；
- 预取只在生产模式运行，不在开发模式运行。

## 让已知文章成为静态路由

当所有文章都是本地文件时，构建阶段就能得到完整 slug 列表：

```tsx
// src/app/[postSlug]/page.tsx
export async function generateStaticParams() {
  const posts = await getBlogPostList();

  return posts.map(({ slug }) => ({
    postSlug: slug,
  }));
}
```

这时普通链接通常已经足够：

```tsx
import Link from 'next/link';

export default function BlogSummaryCard({ slug, title }) {
  return <Link href={`/${slug}`}>{title}</Link>;
}
```

不要条件反射式地添加 `prefetch={true}`。对于静态路由，它通常只是重复默认意图；对于动态路由，它可以缩短点击延迟，但也会为读者可能永远不会打开的目标消耗服务端、网络和客户端缓存资源。

## 为大型列表选择策略

对于较短的首页，自动视口预取通常合理。包含数百个链接的归档页可能需要更有选择性的策略。悬停或聚焦时激活就是一种方案：

```tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function IntentPrefetchLink({ href, children }) {
  const [active, setActive] = useState(false);

  return (
    <Link
      href={href}
      prefetch={active ? null : false}
      onMouseEnter={() => setActive(true)}
      onFocus={() => setActive(true)}
    >
      {children}
    </Link>
  );
}
```

加入 focus 能为键盘用户保留“有意访问”的信号。触摸设备没有 hover，因此这种策略会有意用一部分导航速度换取更少的后台工作。

## 动态路由需要可见反馈

如果文章必须在请求时渲染，添加有意义的 `loading.tsx`，让 Next.js 能够部分预取路由并立即显示反馈。也可以使用 `useLinkStatus`，在链接上附加较弱的等待指示。过渡期间要保持当前页面可交互，不要阻塞整个界面。

Next.js 的[链接与导航](https://nextjs.org/docs/app/getting-started/linking-and-navigating)指南介绍了当前预渲染、部分预取、流式渲染和客户端过渡之间的关系。

## 修改策略前先诊断

使用生产构建并检查网络面板：

1. 路由 payload 是否在点击前就已请求？
2. 构建输出和开发工具把该路由判定为静态还是动态？
3. 延迟发生在服务端响应、payload 传输、JavaScript 执行还是水合？
4. 目标页面是否立即导入了很大的交互组件？
5. 在缓存已预热的再次访问中，结果是否不同？

如果服务端很慢，就分析内容加载和 MDX 编译。如果 payload 很大，就减少客户端边界，并懒加载非关键组件。如果水合较晚，就检查客户端 bundle。如果路由从未预取，就修正渲染方式或链接策略。服务商特有的“冷启动”只是可能原因之一，在没有耗时证据时不应先入为主。
