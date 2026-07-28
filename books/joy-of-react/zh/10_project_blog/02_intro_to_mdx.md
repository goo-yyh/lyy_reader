# MDX：可以嵌入组件的内容

Markdown 针对文字内容做了优化。它用简洁的语法表达段落、标题、列表、链接和代码：

```md
## Remainders

`17 % 5` evaluates to **2**.
```

MDX 是 Markdown 的超集，还允许使用 JSX：

```mdx
## Explore the operation

Change both values and watch the remainder:

<DivisionGroupsDemo initialDividend={17} initialDivisor={5} />
```

编译器会把文档转换为 React 组件。普通 Markdown 元素会变成 React 元素，`DivisionGroupsDemo` 则从显式的组件映射中解析。结果仍然是一篇文档，但其中选定的部分可以交互。

## 将内容视为数据或代码

传统 CMS 把文章视为数据。应用获取结构化字段，再决定如何渲染。当内容由非开发人员编辑、工作流需要审批，或者同一份内容要提供给多个客户端时，这种模式很合适。

由仓库管理的 MDX 则把文章的一部分视为代码。它带来以下能力：

- 内容修改和组件实现可以一起进行版本管理；
- 可以直接组合经过批准的 React 组件；
- 可以在构建阶段验证和预览；
- 可以严格控制排版和语法高亮。

它也会承担代码所具有的成本：

- 作者需要使用仓库工作流；
- 错误的导入或表达式可能让构建失败；
- 组件 API 变化时可能需要迁移内容；
- 任意 MDX 都必须被视为可执行输入。

这是一个架构选择，而不是立场之争。产品可以让普通文章使用 CMS，只在交互式教程中使用 MDX。

## 元数据应与文档放在一起

文章通常需要标题、摘要、发布日期和 slug。一种常见约定是 YAML frontmatter：

```md
---
title: Understanding the Modulo Operator
abstract: A visual model for quotients and remainders.
publishedOn: 2026-07-28
---

The modulo operator returns the remainder after integer division.
```

Frontmatter 不是 Markdown 或 MDX 的核心语法。`gray-matter` 这样的解析器可以把它与文档正文分开：

```js
import matter from 'gray-matter';

const { data: frontmatter, content } = matter(rawFile);
```

解析步骤应该验证结果，而不是直接信任字符串字段。尤其要明确解析日期、拒绝重复 slug，并在报错时指出包含无效数据的文件名。

MDX 也可以直接导出 JavaScript 值：

```mdx
export const metadata = {
  title: 'Understanding the Modulo Operator',
  publishedOn: '2026-07-28',
}

# Understanding the Modulo Operator
```

当 MDX 文件由 bundler 导入时，ES 模块导出非常自然；当应用通过文件系统发现原始文件时，frontmatter 通常更方便。应选择一种规范表示；同时维护两份元数据会产生漂移。

## 组件映射是一套 API

MDX 渲染器接收一份名称映射和元素覆盖：

```jsx
const components = {
  pre: CodeSnippet,
  DivisionGroupsDemo,
  CircularColorsDemo,
};

<MDXRemote source={content} components={components} />
```

这份映射就是提供给内容作者的公共 API。因为每篇文章都可能依赖它，所以稳定的名称、清晰记录的 props 和向后兼容的变更非常重要。不要为了“以后可能用到”而暴露整个应用命名空间；小而明确的允许列表更容易审查和保护。

元素覆盖还能统一语义。例如，自定义 `a` 组件可以区分内部和外部导航，自定义 `pre` 组件可以集中处理高亮和复制控件。替换元素时要保留原有的可访问性，不要只追求视觉相似而削弱语义。

## 服务端与客户端边界

在 App Router 中渲染的 MDX 可以是服务端组件。大部分文字内容不产生客户端 JavaScript；只有嵌入的交互组件会增加客户端边界：

```jsx
'use client';

import { useState } from 'react';

export default function CounterDemo() {
  const [count, setCount] = useState(0);

  return (
    <button type="button" onClick={() => setCount((value) => value + 1)}>
      Count: {count}
    </button>
  );
}
```

从服务端渲染的 MDX 树传入该组件的 props 必须可序列化。可以传字符串、数字、布尔值、数组和普通对象；不要传仅服务端函数或 Node 资源。

## 信任边界

MDX 可以执行 JavaScript。只有当内容可信、可以使用应用权限运行时，它才安全。不要把用户提交或任意远程文档直接编译为 MDX。对于不受信任的内容，应使用禁用原始 HTML 并清理结果树的 Markdown 流水线，或者定义无法执行代码的受限内容 schema。

[MDX 文档](https://mdxjs.com/docs/what-is-mdx/)解释了这种语言模型。下一章将重点讨论 Next.js 中的集成选择。
