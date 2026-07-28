# Hello Next.js

一个最小 App Router 项目需要包清单、Next.js 配置以及 `app` 路由树。官方生成器会用相互兼容的版本与实用默认值创建这些部分。

## 创建并运行项目

Next.js 16 要求 Node.js 20.9 或更高版本。先确认当前运行时，再创建项目：

```bash
node --version
npx create-next-app@latest hello-next --yes
cd hello-next
npm run dev
```

生成器默认启用 TypeScript、ESLint、App Router、Tailwind CSS、Turbopack 与 `@/*` 导入别名。然后访问 `http://localhost:3000`。

最重要的结构如下：

```text
hello-next/
├── public/
├── src/
│   └── app/
│       ├── globals.css
│       ├── layout.tsx
│       └── page.tsx
├── next.config.ts
├── package.json
└── tsconfig.json
```

如果生成器没有启用 `src`，`app` 目录会出现在项目根目录。这两种布局都受支持。

## 根布局

每个 App Router 应用都必须有根布局。它拥有文档的 `<html>` 与 `<body>` 元素，并包裹全部路由：

```tsx
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Field Notes',
    template: '%s | Field Notes',
  },
  description: 'Concise notes about the web platform.',
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

只有根布局应创建 `<html>` 与 `<body>`。嵌套布局只包裹路由内容，不会重新创建文档。

## 首页

`src/app/page.tsx` 映射到 `/`：

```tsx
import Link from 'next/link';

export default function HomePage() {
  return (
    <main>
      <h1>Field Notes</h1>
      <p>Short explanations of durable web concepts.</p>
      <Link href="/about">About this site</Link>
    </main>
  );
}
```

这个页面默认是服务器组件。它可以像上面一样同步渲染，也可以在需要服务器数据时写成 `async`。

## 嵌套路由

创建 `src/app/about/page.tsx`：

```tsx
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About',
};

export default function AboutPage() {
  return (
    <main>
      <h1>About</h1>
      <p>These notes favor examples that can be tested.</p>
      <Link href="/">Return home</Link>
    </main>
  );
}
```

文件夹名称会成为 URL 片段，因此这个文件映射到 `/about`。两个页面都会被根布局包裹。

## 开发与生产命令

标准命令各有不同用途：

```bash
npm run dev
npx eslint .
npm run build
npm run start
```

- `dev` 启动带有快速刷新的开发服务器。
- `eslint` 检查源码质量。Next.js 16 的 `next build` 不再自动执行代码检查。
- `build` 创建优化后的生产构建，并报告路由渲染行为。
- `start` 在 Node.js 运行时提供已经完成的构建。

部署前必须运行生产构建。开发模式在缓存、错误报告与资源优化等方面有意采用不同的行为。

当前要求见 [安装指南](https://nextjs.org/docs/app/getting-started/installation) 与 [布局和页面指南](https://nextjs.org/docs/app/getting-started/layouts-and-pages)。
