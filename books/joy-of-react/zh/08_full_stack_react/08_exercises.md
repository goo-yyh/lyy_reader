# 练习：构建一棵小型路由树

这个练习会把最小项目扩展成一个可导航的小型知识库，用来练习路由映射、共享布局、元数据以及默认的服务器组件边界。

## 起始项目

如果还没有项目，可以先创建一个：

```bash
npx create-next-app@latest route-practice --yes
cd route-practice
npm run dev
```

项目启用了 `src` 目录时，在 `src/app` 中工作；否则使用 `app`。

## 要求

创建以下路由：

- `/`：链接到两篇笔记的索引。
- `/notes/rendering`：关于渲染的笔记。
- `/notes/accessibility`：关于无障碍的笔记。

在 `notes/layout.tsx` 添加一个布局，并满足以下要求：

- 显示“Notes”标题以及返回 `/` 的链接。
- 同时包裹两篇笔记页面。
- 导出以 `| Notes` 结尾的标题模板。

全部组件都保留为服务器组件。这里不需要状态、事件处理器或 `'use client'` 指令。

完成后的路由树应如下所示：

```text
src/app/
├── layout.tsx
├── page.tsx
└── notes/
    ├── layout.tsx
    ├── accessibility/
    │   └── page.tsx
    └── rendering/
        └── page.tsx
```

阅读解答前，请确认两条笔记路由在浏览器直接刷新后也能加载，而不只是在点击链接后可用。

## 解答

索引使用 `Link`，这样水合后的访问可以使用客户端导航，同时保留普通链接语义：

```tsx
// src/app/page.tsx
import Link from 'next/link';

const notes = [
  { href: '/notes/rendering', label: 'Rendering' },
  { href: '/notes/accessibility', label: 'Accessibility' },
];

export default function HomePage() {
  return (
    <main>
      <h1>Knowledge Base</h1>
      <ul>
        {notes.map((note) => (
          <li key={note.href}>
            <Link href={note.href}>{note.label}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
```

嵌套布局创建共享结构与元数据：

```tsx
// src/app/notes/layout.tsx
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: {
    default: 'Notes',
    template: '%s | Notes',
  },
};

export default function NotesLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <header>
        <Link href="/">Knowledge Base</Link>
        <strong>Notes</strong>
      </header>
      {children}
    </>
  );
}
```

每个 `page.tsx` 都会让所在片段可以公开访问：

```tsx
// src/app/notes/rendering/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Rendering',
};

export default function RenderingPage() {
  return (
    <main>
      <h1>Rendering</h1>
      <p>Rendering turns application data into a UI description.</p>
    </main>
  );
}
```

```tsx
// src/app/notes/accessibility/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accessibility',
};

export default function AccessibilityPage() {
  return (
    <main>
      <h1>Accessibility</h1>
      <p>Semantic HTML gives interactions a reliable foundation.</p>
    </main>
  );
}
```

## 验证

同时运行静态检查与生产编译：

```bash
npx eslint .
npm run build
```

然后确认：

- 构建结果列出了 `/`、`/notes/rendering` 与 `/notes/accessibility`。
- 在两篇笔记之间导航时，笔记布局会保持可见。
- 每个浏览器标题都包含笔记标题与 `| Notes` 后缀。
- 即使 `Link` 会增强后续导航，查看页面源代码时仍能找到笔记内容。

如果路由返回 404，先检查目录名称，以及该片段是否有默认导出的 `page.tsx`。
