# 在 Next.js 中使用 MDX

Next.js 支持多种合理的 MDX 架构。应根据内容的位置以及应用是否需要动态发现文档来选择。

| 需求 | 合适的方案 |
| --- | --- |
| 以模块形式导入或直接作为路由的本地 MDX | 官方 `@next/mdx` 集成 |
| 由 slug 选择、仓库管理的原始 MDX | 与 RSC 兼容的 MDX 求值器 |
| 不受信任的用户内容 | 经过清理的 Markdown，而不是可执行 MDX |

当前官方指南是[如何在 Next.js 中使用 Markdown 和 MDX](https://nextjs.org/docs/app/guides/mdx)。升级时要结合已安装的 Next.js 版本重新确认，因为编译器和 bundler 的行为可能变化。

## 方案一：使用 `@next/mdx` 本地导入

安装官方集成：

```bash
npm install @next/mdx @mdx-js/loader @mdx-js/react @types/mdx
```

启用 `.mdx` 页面和导入扩展名：

```js
// next.config.mjs
import createMDX from '@next/mdx';

const withMDX = createMDX();

export default withMDX({
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
});
```

App Router 项目还必须在项目根目录添加 `mdx-components.tsx`；如果项目使用 `src` 目录，则放在 `src` 内：

```tsx
// src/mdx-components.tsx
import type { MDXComponents } from 'mdx/types';
import CodeSnippet from '@/components/CodeSnippet';

const components: MDXComponents = {
  pre: CodeSnippet,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
```

随后就能像组件一样导入 MDX 文件：

```tsx
import Article from '@/content/modulo-operator.mdx';

export default function Page() {
  return <Article />;
}
```

这种方案让 bundler 完整了解内容依赖图。对于少量本地文档，它是很好的默认选择，也允许受信任的 MDX 使用显式导入。

## 方案二：根据 slug 选择原始 MDX

有些博客把文件放在内容目录中，用 `fs` 发现文件、解析 frontmatter，再使用路由 slug 选择文件。这需要一个能接收 MDX 字符串的求值器。

历史上的 `next-mdx-remote` 仓库已经归档。新的 React 19 应用应选择与当前 React 和 Next.js 版本兼容、仍在维护的实现，或者改用官方导入方案。仍在积极维护的 [`next-mdx-remote-client`](https://github.com/ipikuka/next-mdx-remote-client) 提供了 RSC 入口：

```bash
npm install gray-matter next-mdx-remote-client
```

```jsx
import { MDXRemote } from 'next-mdx-remote-client/rsc';

export default async function Article({ source }) {
  return (
    <MDXRemote
      source={source}
      components={{
        pre: CodeSnippet,
        DivisionGroupsDemo,
      }}
    />
  );
}
```

采用这种方案时，内容加载器必须负责：

- 只接受经过验证的 slug，而不是任意路径；
- 把所有文件系统访问留在仅服务端模块中；
- 解析并验证 frontmatter；
- 把缺失文件转换为预期的 `notFound()` 结果；
- 只编译受信任的内容；
- 定义完整的组件允许列表。

## 安全解析文件路径

绝不能把未经检查的路由值直接拼接进路径。在解析文件之前，先拒绝不符合 slug 规则的输入：

```js
import 'server-only';

import path from 'node:path';

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CONTENT_DIR = path.join(process.cwd(), 'content');

export function getPostPath(slug) {
  if (!SLUG_PATTERN.test(slug)) {
    return null;
  }

  return path.join(CONTENT_DIR, `${slug}.mdx`);
}
```

允许列表会在文件系统操作之前就让 `../secrets` 这样的路径遍历字符串失效。根据文件名生成的内容索引还能提供第二层约束：路由只应加载索引中存在的 slug。

## 明确注册交互组件

原始 MDX 求值器通常不会解析文档中任意的应用导入。应该在一个位置集中注册交互组件：

```jsx
// src/helpers/mdx-components.js
import CodeSnippet from '@/components/CodeSnippet';
import DivisionGroupsDemo from '@/components/DivisionGroupsDemo';
import CircularColorsDemo from '@/components/CircularColorsDemo';

export const MDX_COMPONENTS = {
  pre: CodeSnippet,
  DivisionGroupsDemo,
  CircularColorsDemo,
};
```

然后让文档只使用这套稳定 API：

```mdx
<DivisionGroupsDemo initialDividend={17} initialDivisor={5} />
```

即使页面和 MDX 渲染器都是服务端组件，`DivisionGroupsDemo` 仍然可以是客户端组件。服务端生成文档外壳，React 只水合这个交互岛。

## 有意识地选择

当静态导入和基于文件的路由足以满足需求时，优先使用 `@next/mdx`。只有当基于 frontmatter 的发现机制和动态内容目录足以抵偿额外的信任与验证工作时，才使用原始字符串求值器。不要仅仅因为旧示例采用了某个包就继续沿用；升级时必须检查维护状态、React 兼容性、安全公告和当前 Next.js 编译器。
