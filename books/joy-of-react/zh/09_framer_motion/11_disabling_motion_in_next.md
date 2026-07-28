# 在 Next.js App Router 中使用 Motion

Next.js App Router 默认使用服务器组件。Motion 组件可以参与服务器 HTML 渲染，但有状态动画、Hook、`AnimatePresence` 与 `MotionConfig` 需要客户端边界。

应让边界保持较小，使根布局继续作为服务器组件，并保留导出元数据的能力。

## 安装 Motion

```bash
npm install motion
```

## 创建客户端 Provider

`MotionConfig` 使用客户端 Context 与偏好检测。把它包进专用客户端组件：

```tsx
// src/components/MotionProvider.tsx
'use client';

import type { ReactNode } from 'react';
import { MotionConfig } from 'motion/react';

export default function MotionProvider({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );
}
```

在根文档内部渲染 Provider：

```tsx
// src/app/layout.tsx
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import MotionProvider from '@/components/MotionProvider';

export const metadata: Metadata = {
  title: 'Motion Notes',
  description: 'Accessible interface animation examples.',
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
```

布局继续留在服务器。通过客户端组件传递 `children`，不会把产生这些子元素的服务器组件变成客户端模块。

不要只为了导入 Motion，就把根布局标成 `'use client'`。那样会失去元数据 API 等仅限服务器的布局能力，并扩大客户端模块图。

## 在服务器组件中使用 Motion 元素

如果组件只需要声明式 Motion 属性，不需要客户端 Hook 或事件驱动状态，App Router 可以使用专门为服务器导入设计的客户端入口：

```tsx
// src/app/page.tsx — a Server Component
import * as motion from 'motion/react-client';

export default function HomePage() {
  return (
    <main>
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Motion Notes
      </motion.h1>
    </main>
  );
}
```

Motion 元素仍需要客户端 JavaScript 执行动画。这个特殊入口只是让导入它的文件可以继续作为服务器组件。

如果组件需要 `useState`、`useReducedMotion`、手势驱动的应用逻辑或 `AnimatePresence`，应创建普通客户端组件，并从 `motion/react` 导入：

```tsx
// src/components/ExpandableCard.tsx
'use client';

import { useState } from 'react';
import { motion } from 'motion/react';

export default function ExpandableCard() {
  const [open, setOpen] = useState(false);

  return (
    <motion.button
      layout
      type="button"
      aria-expanded={open}
      onClick={() => setOpen((current) => !current)}
    >
      {open ? 'Collapse details' : 'Expand details'}
    </motion.button>
  );
}
```

## 水合与减少动态效果

不要在服务器渲染期间读取 `window.matchMedia`，再选择不同的初始标记。这样可能造成水合不匹配。

`MotionConfig reducedMotion="user"` 会在 Motion 客户端行为中应用偏好。如果自己的组件使用 `useReducedMotion`，两条偏好路径应尽量渲染兼容的初始结构，只改变呈现方式。

测试生产构建：

```bash
npx eslint .
npm run build
npm run start
```

在直接访问与客户端导航两种情况下，分别验证普通路径与减少动态效果路径。开发模式可能掩盖包体、时序与水合差异。

当前框架入口见 [Motion 安装指南](https://motion.dev/docs/react-installation)。
