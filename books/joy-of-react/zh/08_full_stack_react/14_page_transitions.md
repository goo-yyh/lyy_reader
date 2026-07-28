# 页面过渡

App Router 路由默认在服务器渲染，但路由之间移动时，不需要丢弃整个文档。Next.js 会把服务器渲染、预取、流式传输与客户端过渡结合起来。

## `Link` 改变了什么

指向内部路由的普通链接会执行完整文档导航。浏览器请求新文档，并重新创建页面。

`Link` 保留链接语义，同时允许已经水合的路由器只更新发生变化的路由片段：

```tsx
import Link from 'next/link';

export default function PostList({
  posts,
}: {
  posts: Array<{ slug: string; title: string }>;
}) {
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/posts/${post.slug}`}>
            {post.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
```

首次请求时，Next.js 会发送 HTML。水合后的客户端导航则会请求目标所需的数据与代码，把新的 RSC 载荷合并进组件树，保留共享布局，并更新浏览器历史。

这种实现是一项优化，并不是另一种 URL。直接访问、刷新、前进、后退、组合键点击以及“在新标签页打开”都应继续可用。

## 预取

在生产环境中，当 `Link` 进入视口时，Next.js 会自动预取目标路由：

- 静态路由可以完整预取。
- 动态路由可能跳过预取，或只预取共享布局与加载边界。
- 当超长链接列表会浪费资源时，可以用 `prefetch={false}` 关闭自动预取。

不要在服务器组件渲染期间执行不可逆副作用。预取可能在用户真正选择路由之前触发渲染。

预取只是优化，不是正确性前提。即使目标没有预取，每条路由也必须正常工作。

## 流式加载缓慢目标

如果浏览器等待动态路由的服务器结果，却没有任何反馈，页面会显得没有响应。可以在路由片段添加 `loading.tsx`：

```tsx
// src/app/posts/[slug]/loading.tsx
export default function LoadingPost() {
  return (
    <main aria-busy="true">
      <h1>Loading post…</h1>
      <p>Preparing the latest content.</p>
    </main>
  );
}
```

Next.js 会用 Suspense 边界包裹页面。加载界面可以预取并立即展示，同时服务器流式发送完整页面。共享布局继续保持交互，新的导航也可以中断正在等待的导航。

有效的后备界面应保持大致布局，说明正在加载什么，并避免假装数据已经就绪。

## 状态与滚动行为

客户端过渡期间，共享布局会保持挂载，因此其中的状态可以保留。目标页面则会被替换。如果某项状态因为代表 URL 而必须存续，应把它编码在路径或查询参数中，不要只依赖实现缓存。

Next.js 通常会在新页面滚动到顶部。如果确实需要保留滚动位置，`Link` 支持 `scroll={false}`：

```tsx
<Link href="/results?page=2" scroll={false}>
  Next page
</Link>
```

这个选项需要谨慎使用。导航后，键盘与辅助技术用户仍然需要清晰上下文、有意义的标题以及合理的焦点行为。

## 选择正确的控件

应当使用：

- `Link` 进行声明式内部导航。
- `<a>` 访问外部目标、下载文件或执行完整文档过渡。
- 表单或服务器函数执行修改。
- 只有导航依赖已经完成的应用逻辑时，才使用 `useRouter`。

把按钮样式做成链接，并不会获得链接语义。除非同时提供真实链接，否则调用 `router.push` 的点击处理器也会失去原生链接能力。

客户端路由可以改善界面连续性，却不会自动产生视觉动画。如果产品需要动画式视图过渡，应单独设计，并尊重减少动态效果的用户偏好。

当前行为与动态路由预取规则见 [链接与导航](https://nextjs.org/docs/app/getting-started/linking-and-navigating)。
