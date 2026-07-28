# 练习：隔离运行时 CSS-in-JS 边界

这个练习用于掌握真实的第三方客户端边界。运行时 CSS-in-JS 库会使用 React Context，并在渲染期间创建样式，因此 App Router 项目既需要客户端模块边界，也需要服务器渲染样式注册表。

示例使用 `styled-components` 6 或更高版本。具体集成方式取决于库；CSS Modules 与构建时 CSS 方案不需要这套注册表。

## 准备

安装依赖：

```bash
npm install styled-components
```

假设页面最初在自身声明样式包装器，并把整个页面标成客户端代码：

```tsx
'use client';

import styled from 'styled-components';

const MainWrapper = styled.main`
  width: min(100% - 2rem, 48rem);
  margin-inline: auto;
  padding-block: 2rem;
`;

export default function ArticlePage() {
  return (
    <MainWrapper>
      <h1>Choosing a rendering boundary</h1>
      <p>Most of this article is static content.</p>
    </MainWrapper>
  );
}
```

它能渲染，但整个页面都进入了客户端模块图。

## 要求

重构项目，并满足以下条件：

- `ArticlePage` 保持为服务器组件。
- 只有样式包装器与注册表是客户端组件。
- 静态文章子元素由服务器组件产生。
- 样式出现在初始服务器 HTML 中，不发生无样式内容闪烁。
- 生产构建成功，而且没有水合警告。

请先自行重构，再阅读解答。

## 解答

首先启用 styled-components 编译转换：

```ts
// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  compiler: {
    styledComponents: true,
  },
};

export default nextConfig;
```

创建适用于 App Router 流式渲染的注册表：

```tsx
// src/lib/StyledComponentsRegistry.tsx
'use client';

import { useState, type ReactNode } from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import {
  ServerStyleSheet,
  StyleSheetManager,
} from 'styled-components';

export default function StyledComponentsRegistry({
  children,
}: {
  children: ReactNode;
}) {
  const [styleSheet] = useState(() => new ServerStyleSheet());

  useServerInsertedHTML(() => {
    const styles = styleSheet.getStyleElement();
    styleSheet.instance.clearTag();
    return <>{styles}</>;
  });

  if (typeof window !== 'undefined') {
    return <>{children}</>;
  }

  return (
    <StyleSheetManager sheet={styleSheet.instance}>
      {children}
    </StyleSheetManager>
  );
}
```

注册表在服务器渲染期间收集规则，并在每批流式内容使用样式之前插入规则。水合之后，styled-components 接管浏览器中新产生的规则。

在服务器根布局中包裹路由树：

```tsx
// src/app/layout.tsx
import type { ReactNode } from 'react';
import StyledComponentsRegistry from '@/lib/StyledComponentsRegistry';

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <StyledComponentsRegistry>
          {children}
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
```

在布局里导入客户端组件，不会让布局或它的 `children` 变成客户端模块。服务器会渲染子元素，再通过注册表的插槽提供结果。

把运行时样式元素移到独立的客户端文件：

```tsx
// src/components/MainWrapper.tsx
'use client';

import styled from 'styled-components';

const MainWrapper = styled.main`
  width: min(100% - 2rem, 48rem);
  margin-inline: auto;
  padding-block: 2rem;
`;

export default MainWrapper;
```

页面现在可以留在服务器：

```tsx
// src/app/page.tsx
import MainWrapper from '@/components/MainWrapper';

export default function ArticlePage() {
  return (
    <MainWrapper>
      <h1>Choosing a rendering boundary</h1>
      <p>Most of this article is static content.</p>
    </MainWrapper>
  );
}
```

`MainWrapper` 是可以交互的客户端代码，但通过 `children` 传递的静态 JSX 仍由服务器上的 `ArticlePage` 产生。

## 验证与解释

运行：

```bash
npx eslint .
npm run build
npm run start
```

然后确认：

- 页面源代码包含文章与生成的样式规则。
- 终端与浏览器都没有水合警告。
- `page.tsx` 没有 `'use client'` 指令。
- 浏览器 JavaScript 仍包含 styled-components，因为它需要运行时。

当服务器页面包含大量内容或沉重的仅限服务器依赖时，这种拆分可以减少客户端 JavaScript。但它并不必然是每个小组件都值得采用的优化。应测量生产包与运行成本，并把维护复杂度纳入决策。

集成方式及流式渲染注意事项见 [Next.js CSS-in-JS 指南](https://nextjs.org/docs/app/guides/css-in-js)。
