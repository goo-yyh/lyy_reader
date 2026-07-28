# 判断 Suspense 应该用在哪里

Suspense 是一种协调机制：子树等待时，React 可以渲染 fallback，让已经完成的区域独立流式传输，并选择性地水合交互区域。当边界对应有意义的工作和稳定的界面区域时，它很有价值。

但它不会自动改善体验。加载并解析一个很小的本地 MDX 文件可能只需要几毫秒。只短暂出现的 fallback 可能增加视觉扰动，却没有缩短看到有用内容的时间。

## 路由级加载状态

在 App Router 中，`loading.tsx` 会在页面外围创建 Suspense 边界：

```tsx
// src/app/[postSlug]/loading.tsx
export default function LoadingPost() {
  return (
    <article aria-busy="true" aria-label="Loading article">
      <div className="title-skeleton" />
      <div className="paragraph-skeleton" />
      <div className="paragraph-skeleton" />
    </article>
  );
}
```

它会带来两个彼此独立的效果：

1. 路由可以先发送 fallback，再流式传输页面；
2. 动态路由可以部分预取共享布局和 fallback，让导航立即显示反馈。

当前行为记录在 [loading.js](https://nextjs.org/docs/app/api-reference/file-conventions/loading) 文档中。流式响应已经发送了响应头，因此之后发生的 `notFound()` 会通过 noindex 元数据表示，但 HTTP 状态仍是 `200`。如果真实的 `404` 状态很重要，就要在流式传输开始前确认 slug 存在。

## 选择最小且有意义的边界

如果文章外壳和 frontmatter 很快，但相关文章查询较慢，应保持文章可见，只让这个独立区域进入等待：

```tsx
import { Suspense } from 'react';

export default async function PostPage({ params }) {
  const { postSlug } = await params;
  const post = await loadBlogPost(postSlug);

  return (
    <>
      <Article post={post} />
      <Suspense fallback={<RelatedPostsSkeleton />}>
        <RelatedPosts currentSlug={postSlug} />
      </Suspense>
    </>
  );
}
```

这种放置方式会保留已经可用的内容，避免用 spinner 替换整个页面，并允许独立工作稍后流式到达。

## 不要人为增加延迟

设置最短显示时间可以减少 fallback 闪烁，但也会让每次快速导航都变慢。如果过渡短到不值得显示加载状态，应删除或弱化这个状态。对于全局等待指示器，可以用很短的 CSS 显示延迟，让它在快速过渡中保持不可见，同时不延迟导航本身。

骨架屏也遵循同样的原则：

- 当最终几何结构可预测时使用骨架屏；
- 当结构未知时使用紧凑的进度提示；
- 当没有更有信息量的即时替代内容时，保留当前页面；
- 不要让辅助技术反复播报转瞬即逝的状态。

## 预渲染可能直接消除等待

本地文章的 slug 在构建时已经确定。`generateStaticParams` 可以预渲染它们：

```tsx
export async function generateStaticParams() {
  const posts = await getBlogPostList();

  return posts.map((post) => ({
    postSlug: post.slug,
  }));
}
```

对于这个项目，预渲染通常比路由级骨架屏更有价值：MDX 编译工作移到构建阶段，静态路由可以完整预取，文章也不需要请求时服务端渲染。Suspense 仍然适用于真正发生在请求时或彼此独立的慢速区域。

## 测量生产路径

开发模式会改变编译、缓存和预取行为，因此不能作为可靠的性能基准。应测试生产构建并记录：

- 从点击到视觉反馈的时间；
- 从点击到文章标题出现的时间；
- 点击前路由是否已预取；
- 传输字节数和缓存状态；
- 内容发现、解析和 MDX 编译的服务端耗时；
- 快速网络与限速网络下的行为。

比较三种配置：无路由加载状态的预渲染、无路由加载状态的动态渲染，以及带有意义 `loading.tsx` 的动态渲染。保留真正改善用户体验的配置，而不是使用框架特性最多的配置。
