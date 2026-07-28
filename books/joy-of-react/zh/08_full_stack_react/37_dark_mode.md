# 深色模式

健壮的主题系统有多项要求：

- 第一帧绘制就应使用正确颜色。
- 服务器 HTML 和客户端第一次渲染应当可以稳定 hydration。
- 站点内的明确选择应覆盖操作系统偏好。
- 偏好需要持久保存。
- 表单控件、滚动条和浏览器提供的界面应使用相同配色。
- 两种主题都必须保持可读。

难点不是点击后改变颜色，而是在第一次绘制之前决定主题，同时不制造 hydration 不匹配。

## 从 CSS 开始

把语义颜色保存在自定义属性中：

```css
:root,
:root[data-theme='light'] {
  color-scheme: light;
  --color-text: hsl(230deg 20% 12%);
  --color-surface: hsl(0deg 0% 100%);
  --color-accent: hsl(245deg 80% 52%);
}

:root[data-theme='dark'] {
  color-scheme: dark;
  --color-text: hsl(0deg 0% 96%);
  --color-surface: hsl(230deg 20% 9%);
  --color-accent: hsl(50deg 95% 58%);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    color-scheme: dark;
    --color-text: hsl(0deg 0% 96%);
    --color-surface: hsl(230deg 20% 9%);
    --color-accent: hsl(50deg 95% 58%);
  }
}

body {
  color: var(--color-text);
  background: var(--color-surface);
}
```

不存在 `data-theme` 表示“跟随系统”。明确的 `light` 或 `dark` 值会覆盖媒体查询。

`color-scheme` 属性告诉浏览器如何渲染内置控件和滚动条，但它不会创建应用配色；配色仍由自定义属性定义。

如果产品不需要站点内覆盖，这个纯 CSS 方案已经完整。

## 静态渲染与启动脚本

`localStorage` 属于设备本地存储，在服务器渲染期间不可用。在 `useEffect` 中读取它不会破坏 hydration，但对于第一次绘制来说太晚，页面可能闪现错误主题。

静态渲染应用可以在 body 绘制前运行一小段内联脚本：

```ts
// src/lib/theme-script.ts
export const themeScript = `
(() => {
  try {
    const value = localStorage.getItem('theme');
    const root = document.documentElement;

    if (value === 'light' || value === 'dark') {
      root.dataset.theme = value;
    } else {
      delete root.dataset.theme;
    }
  } catch {
    // Storage can be unavailable. CSS falls back to the system preference.
  }
})();
`;
```

从根 layout 渲染该脚本：

```tsx
// src/app/layout.tsx
import { themeScript } from '@/lib/theme-script';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

脚本只在 hydration 前修改根主题属性。`suppressHydrationWarning` 是针对这一个有意的一层差异所用的狭窄逃生口，不能用来隐藏无关不匹配。

脚本内容应保持常量。绝不要把不可信值插入内联 JavaScript。严格内容安全策略必须通过适当 nonce 或 hash 允许它。

## 构建可访问的偏好控件

支持 `light`、`dark` 和 `system`：

```tsx
'use client';

import { useEffect, useState } from 'react';

const THEMES = ['light', 'dark', 'system'];

export default function ThemePicker() {
  const [theme, setTheme] = useState('system');

  useEffect(() => {
    const saved = localStorage.getItem('theme');

    if (saved === 'light' || saved === 'dark') {
      setTheme(saved);
    }
  }, []);

  function applyTheme(nextTheme) {
    setTheme(nextTheme);

    if (nextTheme === 'system') {
      localStorage.removeItem('theme');
      delete document.documentElement.dataset.theme;
    } else {
      localStorage.setItem('theme', nextTheme);
      document.documentElement.dataset.theme = nextTheme;
    }
  }

  return (
    <fieldset>
      <legend>Color theme</legend>

      {THEMES.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={theme === option}
          onClick={() => applyTheme(option)}
        >
          {option}
        </button>
      ))}
    </fieldset>
  );
}
```

服务器和客户端第一次渲染都使用 `system`，因此控件能够一致 hydration。hydration 结束后，effect 再让选中按钮与存储同步。在此之前，启动脚本已经应用了正确颜色。

选择“system”时，因为不存在覆盖属性，CSS 会自动跟随之后发生的 `prefers-color-scheme` 变化。

## 使用 Cookie 请求时渲染

Cookie 会随 HTTP 请求发送，因此服务器能够渲染已知偏好：

```tsx
import { cookies } from 'next/headers';

function parseTheme(value) {
  return value === 'dark' ? 'dark' : 'light';
}

export default async function RootLayout({ children }) {
  const cookieStore = await cookies();
  const theme = parseTheme(cookieStore.get('theme')?.value);

  return (
    <html lang="en" data-theme={theme}>
      <body>{children}</body>
    </html>
  );
}
```

在当前 Next.js 中，`cookies()` 是异步函数。它属于 Request API，因此在 layout 中读取会让路由采用请求时渲染。启用 Cache Components 后，请求时读取还必须遵守其 Suspense 与静态外壳规则；把请求数据应用到根 `<html>` 元素可能阻止生成完整静态外壳。

应验证 Cookie 值，不能把任意字符串直接复制到标记中。

Server Component 可以读取 Cookie，但不能在渲染期间设置。应在 Server Function 或 Route Handler 中写入偏好：

```ts
// src/app/theme-actions.ts
'use server';

import { cookies } from 'next/headers';

export async function saveTheme(theme: string) {
  if (theme !== 'light' && theme !== 'dark') {
    throw new Error('Invalid theme');
  }

  const cookieStore = await cookies();
  cookieStore.set('theme', theme, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
}
```

为了立即提供视觉反馈，Client Component 可以先更新 `document.documentElement.dataset.theme`，再在后台持久化 Cookie。如果必须等待服务器往返后才变色，控件会显得不必要地迟钝。

## 选择持久化模型

| 模型 | 第一次绘制 | 渲染成本 | 最适合 |
| --- | --- | --- | --- |
| CSS 与系统偏好 | 无需 JavaScript 即可正确 | 可以保持静态 | 没有站点内覆盖 |
| `localStorage` 与启动脚本 | 早期脚本执行后正确 | 可以保持静态 | 设备本地偏好 |
| 服务器读取 Cookie | 服务器 HTML 包含偏好 | 请求时渲染 | 服务器必须知道偏好 |

需要登录的应用还可以把偏好保存到用户资料，并同步到 Cookie 或本地存储，以便尽早渲染。

## 避免 hydration 错误

下面的写法不安全：

```jsx
// Crashes on the server.
const theme = localStorage.getItem('theme');
```

```jsx
// Server and browser can choose different initial markup.
const [theme] = useState(() =>
  window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
);
```

hydration 要求服务器产物与客户端第一次渲染一致。浏览器专用读取应放在 effect、React 之前执行的早期启动脚本，或纯客户端子树中。`suppressHydrationWarning` 不是通用修复机制。

## 测试完整系统

验证：

1. 分别在两种操作系统主题下首次访问。
2. 明确选择 light、dark 和 system。
3. 重新加载与客户端导航。
4. 如果 CSS fallback 很重要，禁用 JavaScript 后测试。
5. 存储不可用或被阻止。
6. JavaScript 和网络缓慢时是否闪烁主题。
7. 表单控件、焦点环、图片、图表和代码块。
8. 对比度与 forced-colors 行为。
9. 如果使用 Cookie，检查过期时间与安全属性。
10. 使用项目真实缓存配置执行生产构建。

参阅 [`prefers-color-scheme`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-color-scheme)、[`color-scheme`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme)、Next.js [`cookies`](https://nextjs.org/docs/app/api-reference/functions/cookies) 和 React [hydration](https://react.dev/reference/react-dom/client/hydrateRoot) 参考。
