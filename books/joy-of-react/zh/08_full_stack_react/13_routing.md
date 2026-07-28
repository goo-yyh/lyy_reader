# 路由

路由把 URL 映射到应用行为。一条良好的路由应当可以直接打开、收藏、分享、刷新，并能通过浏览器的前进与后退再次访问。

App Router 根据文件系统建立这种映射。`app` 中的每个文件夹代表一个 URL 片段，特殊文件则定义该片段发生什么。

## 页面与布局

观察下面的路由树：

```text
src/app/
├── layout.tsx
├── page.tsx
├── about/
│   └── page.tsx
└── dashboard/
    ├── layout.tsx
    ├── loading.tsx
    ├── page.tsx
    └── settings/
        └── page.tsx
```

它会创建这些页面：

- `src/app/page.tsx` → `/`
- `src/app/about/page.tsx` → `/about`
- `src/app/dashboard/page.tsx` → `/dashboard`
- `src/app/dashboard/settings/page.tsx` → `/dashboard/settings`

根布局包裹全部页面。控制台布局还会包裹两条控制台路由。发生客户端导航时，共享布局会保持挂载，并保留其中的客户端状态。

只有文件夹并不会创建公开路由。放在附近的组件、数据函数、测试与样式都不会公开，除非片段包含 `page.tsx` 或 `route.ts`。

## 默认使用链接导航

在同一个 Next.js 应用内导航到另一个位置时，使用 `Link`：

```tsx
import Link from 'next/link';

export default function Navigation() {
  return (
    <nav aria-label="Primary">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/dashboard">Dashboard</Link>
    </nav>
  );
}
```

`Link` 会渲染为链接，因此保留在新标签页打开、复制地址，以及 JavaScript 水合前仍可跳转等原生行为。水合之后，Next.js 可以预取并执行客户端过渡。

外部网站、文件下载，或任何应当离开当前应用的目标，应使用普通 `<a>`。不改变当前位置的操作，应使用 `<button>`。

## 路由专属界面

特殊文件让路由行为与路由放在一起：

- `loading.tsx` 为片段提供立即可见的 Suspense 后备界面。
- `error.tsx` 捕获该片段以下未处理的渲染错误。
- `not-found.tsx` 展示 `notFound()` 或资源不匹配的结果。
- `template.tsx` 与布局相似，但每次导航都会创建新实例。

共享界面与客户端状态需要保留时，应选择布局。只有明确需要重新挂载后代时，才使用模板。

## 在不改变 URL 的情况下组织代码

带圆括号的路由组可以组织路由，却不会增加 URL 片段。例如，`app/(marketing)/about/page.tsx` 与 `app/about/page.tsx` 都会映射到 `/about`，因此同一项目里只能存在其中一个。

以下划线开头的文件夹是私有实现文件夹，不参加路由。这些工具可以让路由树表达代码归属，而不必把每个组织细节都暴露进 URL。

## 路由设计原则

优先设计满足以下条件的路由：

- 使用稳定的资源标识符或可读 Slug。
- 需要在刷新与分享后保留的导航状态放在 URL 中。
- 资源缺失时返回真实的不存在状态。
- 在服务器强制执行授权，而不只是隐藏链接。
- 不在 URL 中编码密钥或敏感值。

排序、筛选等可选视图状态适合放在查询参数中；资源身份或层级则更适合使用路径片段。

全部约定见 [Next.js 项目结构](https://nextjs.org/docs/app/getting-started/project-structure)。
