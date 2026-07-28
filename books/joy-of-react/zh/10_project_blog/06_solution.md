# 完整项目解法

这套解法保留了原来的七个练习顺序，但把实现更新为当前 App Router 应用的写法。项目使用由 frontmatter 驱动的本地文件，因此选择与 RSC 兼容的原始 MDX 求值器，而不是基于导入的 `@next/mdx` 方案。

安装仅服务端内容工具、MDX 渲染器、语法高亮器和动画库：

```bash
npm install gray-matter next-mdx-remote-client server-only shiki motion
```

在 lockfile 中锁定版本，并确认所选版本支持当前安装的 Node.js、React 和 Next.js。MDX 是可执行输入，因此这套架构只适合由仓库管理的内容。

`content/` 中的每个文件采用以下结构：

```md
---
title: Understanding the Modulo Operator
abstract: A visual model for quotients and remainders.
publishedOn: 2026-07-28
---

# Understanding the Modulo Operator

The modulo operator returns the remainder after integer division.
```

## 练习一：首页文章列表

### 构建经过验证的内容索引

把 Node API 留在永远不会进入客户端依赖图的模块中。加载器同时验证路由 slug 和元数据：

```js
// src/helpers/file-helpers.js
import 'server-only';

import { cache } from 'react';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';

const CONTENT_DIR = path.join(process.cwd(), 'content');
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const DATE_TIME_PATTERN =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:?\d{2})$/;

export function parsePublishedOn(value) {
  if (typeof value !== 'string') {
    return null;
  }

  if (DATE_ONLY_PATTERN.test(value)) {
    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));

    return date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
      ? date
      : null;
  }

  if (!DATE_TIME_PATTERN.test(value)) {
    return null;
  }

  const timestamp = Date.parse(value);
  return Number.isNaN(timestamp) ? null : new Date(timestamp);
}

function validateFrontmatter(value, filename) {
  if (value === null || typeof value !== 'object') {
    throw new Error(`${filename}: frontmatter must be an object`);
  }

  const { title, abstract, publishedOn } = value;

  if (typeof title !== 'string' || title.trim() === '') {
    throw new Error(`${filename}: title must be a non-empty string`);
  }

  if (typeof abstract !== 'string' || abstract.trim() === '') {
    throw new Error(`${filename}: abstract must be a non-empty string`);
  }

  if (parsePublishedOn(publishedOn) === null) {
    throw new Error(
      `${filename}: publishedOn must be an ISO date or datetime`
    );
  }

  return {
    title: title.trim(),
    abstract: abstract.trim(),
    publishedOn,
  };
}

async function readPost(slug) {
  if (!SLUG_PATTERN.test(slug)) {
    return null;
  }

  const filename = `${slug}.mdx`;
  const filePath = path.join(CONTENT_DIR, filename);

  let rawFile;

  try {
    rawFile = await readFile(filePath, 'utf8');
  } catch (error) {
    if (error?.code === 'ENOENT') {
      return null;
    }

    throw error;
  }

  const { data, content } = matter(rawFile);

  return {
    slug,
    frontmatter: validateFrontmatter(data, filename),
    content,
  };
}

export const loadBlogPost = cache(readPost);

export async function getBlogPostList() {
  const entries = await readdir(CONTENT_DIR, {
    withFileTypes: true,
  });

  const filenames = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.mdx'))
    .map((entry) => entry.name)
    .sort();

  const posts = await Promise.all(
    filenames.map(async (filename) => {
      const slug = path.basename(filename, '.mdx');

      if (!SLUG_PATTERN.test(slug)) {
        throw new Error(`${filename}: filename is not a valid slug`);
      }

      const post = await loadBlogPost(slug);

      if (!post) {
        throw new Error(`${filename}: file disappeared while building the index`);
      }

      return {
        slug,
        ...post.frontmatter,
      };
    })
  );

  return posts.sort((a, b) => {
    const dateDifference =
      parsePublishedOn(b.publishedOn).getTime() -
      parsePublishedOn(a.publishedOn).getTime();

    return dateDifference || a.title.localeCompare(b.title);
  });
}
```

`cache` 会对 React 处理同一服务端请求期间发生的 `loadBlogPost` 调用去重。它不是跨请求持久存在的内容缓存。当前语义可参考 React 的 [`cache` 文档](https://react.dev/reference/react/cache)。

首页继续保持为服务端组件：

```jsx
// src/app/page.js
import BlogSummaryCard from '@/components/BlogSummaryCard';
import { getBlogPostList } from '@/helpers/file-helpers';

export default async function HomePage() {
  const posts = await getBlogPostList();

  return (
    <main>
      <h1>Latest articles</h1>

      <div className="post-grid">
        {posts.map((post) => (
          <BlogSummaryCard key={post.slug} {...post} />
        ))}
      </div>
    </main>
  );
}
```

使用 slug 作为 React key，因为它代表内容身份。使用数组索引会让身份取决于当前排序。

## 练习二：显示 MDX

### 注册内容创作 API

组件映射定义了文章可以使用的全部自定义名称：

```js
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

### 渲染动态文章路由

文章页面会在渲染前验证内容是否缺失，并预渲染每个已知的本地 slug：

```jsx
// src/app/[postSlug]/page.js
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote-client/rsc';

import BlogHero from '@/components/BlogHero';
import {
  getBlogPostList,
  loadBlogPost,
} from '@/helpers/file-helpers';
import { MDX_COMPONENTS } from '@/helpers/mdx-components';

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getBlogPostList();

  return posts.map(({ slug }) => ({
    postSlug: slug,
  }));
}

export default async function BlogPostPage({ params }) {
  const { postSlug } = await params;
  const post = await loadBlogPost(postSlug);

  if (!post) {
    notFound();
  }

  return (
    <article>
      <BlogHero {...post.frontmatter} />
      <MDXRemote
        source={post.content}
        components={MDX_COMPONENTS}
      />
    </article>
  );
}
```

在当前 App Router 版本中，`params` 是 promise。`dynamicParams = false` 会让 `generateStaticParams` 未包含的 slug 直接变为未找到。这适合只有在重新构建后才发生变化的仓库内容；如果新 slug 必须在运行时出现，就应删除它。

这个项目旧版本使用的 `next-mdx-remote` 已经归档。每次升级依赖时，都应重新检查维护分支的 [RSC 文档](https://github.com/ipikuka/next-mdx-remote-client#the-part-associated-with-nextjs-app-router)。

## 练习三：添加元数据

在根布局中定义默认标题和模板：

```jsx
// src/app/layout.js
const siteUrl = process.env.SITE_URL;

if (!siteUrl) {
  throw new Error('SITE_URL is required to generate canonical metadata');
}

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Interactive JavaScript',
    template: '%s • Interactive JavaScript',
  },
  description: 'Visual explanations of JavaScript and React.',
};
```

然后从同一份经过验证的文章数据生成文章元数据：

```jsx
// Add to src/app/[postSlug]/page.js
export async function generateMetadata({ params }) {
  const { postSlug } = await params;
  const post = await loadBlogPost(postSlug);

  if (!post) {
    notFound();
  }

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.abstract,
    alternates: {
      canonical: `/${post.slug}`,
    },
  };
}
```

父布局会应用标题模板，因此页面只需返回文章标题。加载器使用 `cache`，所以一次请求中的元数据生成和页面渲染可以共享文件读取。当前标题模板和异步参数行为记录在 Next.js 的 [`generateMetadata` 文档](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)中。

`metadataBase` 来自必需的部署环境变量，而不是任意请求的 host。这样生产环境缺少规范域名时会明确失败，而不是悄悄生成 localhost canonical URL。

## 练习四：高亮代码片段

Shiki 可以在服务端组件中运行，因此解析器和语法文件无需进入客户端 bundle。MDX 围栏代码通常编译为 `pre > code`；覆盖组件会提取语言 class 和源文本：

```jsx
// src/components/CodeSnippet/CodeSnippet.js
import { Children, isValidElement } from 'react';
import {
  bundledLanguages,
  codeToHtml,
} from 'shiki';

import styles from './CodeSnippet.module.css';

export default async function CodeSnippet({ children }) {
  const codeElement = Children.only(children);

  if (!isValidElement(codeElement)) {
    return <pre>{children}</pre>;
  }

  const className =
    typeof codeElement.props.className === 'string'
      ? codeElement.props.className
      : '';
  const requestedLanguage = className.replace(/^language-/, '') || 'text';
  const language = Object.hasOwn(bundledLanguages, requestedLanguage)
    ? requestedLanguage
    : 'text';
  const code = String(codeElement.props.children).replace(/\n$/, '');
  const html = await codeToHtml(code, {
    lang: language,
    themes: {
      light: 'github-light',
      dark: 'github-dark',
    },
  });

  return (
    <div
      className={styles.wrapper}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
```

应用 Shiki 生成的主题变量，并保留水平滚动：

```css
/* src/components/CodeSnippet/CodeSnippet.module.css */
.wrapper {
  margin-block: 1.5rem;
  overflow-x: auto;
  border-radius: 0.75rem;
}

.wrapper :global(.shiki) {
  min-width: max-content;
  margin: 0;
  padding: 1rem;
}

:global(html[data-theme='dark']) .wrapper :global(.shiki),
:global(html[data-theme='dark']) .wrapper :global(.shiki span) {
  color: var(--shiki-dark) !important;
  background-color: var(--shiki-dark-bg) !important;
}
```

未知语言标签会回退到纯文本，而不是让文章构建失败。如果作者需要 `bundledLanguages` 中不存在的别名，应定义并测试一份明确的别名映射。

## 练习五：动画除法小组件

### 5A：渲染嵌入式客户端组件

MDX 页面仍是服务端组件。交互小组件定义自己的客户端边界。如果它位于首屏以下，可以用一个很小的客户端包装器懒加载实现：

```jsx
// src/components/DivisionGroupsDemo/index.js
'use client';

import dynamic from 'next/dynamic';

const DivisionGroupsDemo = dynamic(
  () => import('./DivisionGroupsDemo'),
  {
    loading: () => <p aria-busy="true">Loading interactive example…</p>,
  }
);

export default DivisionGroupsDemo;
```

把 `dynamic()` 放在客户端组件内，可以明确建立代码拆分点。除非实现确实在渲染期间依赖仅浏览器 API，否则不要设置 `ssr: false`；服务端渲染的控件能提供有用的初始 HTML。对于首屏内的小组件，直接加载客户端组件可能是更好的取舍。

### 5B：建立分组模型并对布局变化做动画

根据两个状态推导完整分组和余数。`useId` 为 `layoutId` 添加命名空间，因此页面上可以同时存在多个小组件实例：

```jsx
// src/components/DivisionGroupsDemo/DivisionGroupsDemo.js
'use client';

import { useId, useState } from 'react';
import {
  LayoutGroup,
  motion,
} from 'motion/react';

import styles from './DivisionGroupsDemo.module.css';

function range(start, end) {
  return Array.from(
    { length: Math.max(0, end - start) },
    (_, index) => start + index
  );
}

export default function DivisionGroupsDemo({
  initialDividend = 17,
  initialDivisor = 5,
}) {
  const namespace = useId();
  const [numOfItems, setNumOfItems] = useState(initialDividend);
  const [groupSize, setGroupSize] = useState(initialDivisor);

  const numOfGroups = Math.floor(numOfItems / groupSize);
  const numInCompleteGroups = numOfGroups * groupSize;
  const groups = Array.from({ length: numOfGroups }, (_, groupIndex) => {
    const start = groupIndex * groupSize;
    return range(start, start + groupSize);
  });
  const remainder = range(numInCompleteGroups, numOfItems);

  return (
    <section className={styles.wrapper} aria-labelledby={`${namespace}-title`}>
      <h3 id={`${namespace}-title`}>Division groups</h3>

      <div className={styles.controls}>
        <label>
          Number of items
          <input
            type="range"
            min="1"
            max="30"
            value={numOfItems}
            onChange={(event) => setNumOfItems(Number(event.target.value))}
          />
          <output>{numOfItems}</output>
        </label>

        <label>
          Group size
          <input
            type="range"
            min="1"
            max="10"
            value={groupSize}
            onChange={(event) => setGroupSize(Number(event.target.value))}
          />
          <output>{groupSize}</output>
        </label>
      </div>

      <LayoutGroup id={namespace}>
        <div className={styles.board} aria-hidden="true">
          {groups.map((group) => (
            <motion.ul
              layout
              className={styles.group}
              key={`group-${group[0]}`}
            >
              {group.map((item) => (
                <motion.li
                  layout
                  layoutId={`item-${item}`}
                  className={styles.item}
                  key={item}
                />
              ))}
            </motion.ul>
          ))}

          {remainder.length > 0 && (
            <motion.ul layout className={styles.remainder}>
              {remainder.map((item) => (
                <motion.li
                  layout
                  layoutId={`item-${item}`}
                  className={styles.item}
                  key={item}
                />
              ))}
            </motion.ul>
          )}
        </div>
      </LayoutGroup>

      <p role="status">
        {numOfItems} ÷ {groupSize} gives {numOfGroups} complete
        {numOfGroups === 1 ? ' group' : ' groups'} and a remainder of{' '}
        {remainder.length}.
      </p>
    </section>
  );
}
```

Motion 的 [`LayoutGroup` 文档](https://motion.dev/docs/react-layout-group)解释了分组 ID 的重要性：如果没有它，`layoutId` 值会共享一个全局命名空间。

使用一个客户端组件包装带动画的应用内容，让它尊重操作系统偏好：

```jsx
// src/components/MotionProvider/MotionProvider.js
'use client';

import { MotionConfig } from 'motion/react';

export default function MotionProvider({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );
}
```

使用 `reducedMotion="user"` 后，当用户请求减少动态效果时，Motion 会禁用 transform 和布局动画。语义化状态文本仍会更新，因此讲解不依赖移动效果。

### 5C：保持余数顺序符合逻辑

余数数组在 DOM 中保持递增顺序。如果设计要求圆点从另一侧堆叠，只改变视觉流向：

```css
/* src/components/DivisionGroupsDemo/DivisionGroupsDemo.module.css */
.board {
  display: flex;
  align-items: flex-end;
  gap: 1rem;
}

.group,
.remainder {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
  margin: 0;
  padding: 0.75rem;
  list-style: none;
}

.remainder {
  flex-direction: row-reverse;
  justify-content: flex-end;
}

.item {
  width: 1rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--color-accent);
}
```

不要在渲染期间对共享派生数组调用 `.reverse()`；它会修改数组，让后续推理变得困难。CSS 可以控制展示方式，而 DOM 顺序仍然保留可预测的数据模型。

## 练习六：环形颜色小组件

选中索引为 `elapsed % COLORS.length`。interval 只在播放时存在，使用函数式状态更新，并且总会执行清理：

```jsx
// src/components/CircularColorsDemo/CircularColorsDemo.js
'use client';

import { useEffect, useId, useState } from 'react';
import { motion } from 'motion/react';

import styles from './CircularColorsDemo.module.css';

const COLORS = [
  { name: 'red', value: '#ef4444' },
  { name: 'amber', value: '#f59e0b' },
  { name: 'green', value: '#22c55e' },
  { name: 'blue', value: '#3b82f6' },
  { name: 'violet', value: '#8b5cf6' },
];

export default function CircularColorsDemo() {
  const namespace = useId();
  const [elapsed, setElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const selectedIndex = elapsed % COLORS.length;
  const selectedColor = COLORS[selectedIndex];

  useEffect(() => {
    if (!isPlaying) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setElapsed((current) => current + 1);
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isPlaying]);

  function reset() {
    setIsPlaying(false);
    setElapsed(0);
  }

  return (
    <section className={styles.wrapper} aria-labelledby={`${namespace}-title`}>
      <h3 id={`${namespace}-title`}>Circular color index</h3>

      <ol className={styles.colors} aria-hidden="true">
        {COLORS.map((color, index) => (
          <li
            className={styles.color}
            style={{ '--color': color.value }}
            key={color.value}
          >
            {index === selectedIndex && (
              <motion.span
                className={styles.selection}
                layoutId={`${namespace}-selection`}
              />
            )}
          </li>
        ))}
      </ol>

      <p role="status">
        Step {elapsed}: index {selectedIndex}, {selectedColor.name}.
      </p>

      <div className={styles.actions}>
        <button
          type="button"
          aria-pressed={isPlaying}
          onClick={() => setIsPlaying((current) => !current)}
        >
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button type="button" onClick={reset}>
          Reset
        </button>
      </div>
    </section>
  );
}
```

通过明确的客户端边界导出它：

```jsx
// src/components/CircularColorsDemo/index.js
'use client';

export { default } from './CircularColorsDemo';
```

开始播放时不会立即增加计数；第一次变化发生在一个 interval 之后。暂停会触发 effect 清理，重置会让计时器状态和可见索引都回到初始值。

## 练习七：无闪烁深色模式

对于完全静态的博客，服务端无法读取 `localStorage`。一个很小的绘制前脚本可以在 CSS 绘制文档之前选择已保存主题或系统主题。React 在水合后读取已经建立的 DOM 值。

### 定义主题 token

```css
/* src/app/styles.css */
:root,
html[data-theme='light'] {
  color-scheme: light;
  --color-background: #ffffff;
  --color-text: #171717;
  --color-muted: #5f6368;
  --color-accent: #6d28d9;
}

html[data-theme='dark'] {
  color-scheme: dark;
  --color-background: #111116;
  --color-text: #f4f4f5;
  --color-muted: #a1a1aa;
  --color-accent: #c4b5fd;
}

body {
  color: var(--color-text);
  background: var(--color-background);
}
```

### 在绘制前初始化

最终根布局还会把减少动态效果 provider 放在 `body` 内部，同时仍以 `html` 和 `body` 作为规定的根元素：

```jsx
// src/app/layout.js
import MotionProvider from '@/components/MotionProvider/MotionProvider';
import Header from '@/components/Header';

import './styles.css';

const THEME_SCRIPT = `
(() => {
  const apply = (theme) => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  };

  try {
    const saved = localStorage.getItem('color-theme');
    const system = matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
    apply(saved === 'light' || saved === 'dark' ? saved : system);
  } catch {
    apply(
      matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
    );
  }
})();
`;

const siteUrl = process.env.SITE_URL;

if (!siteUrl) {
  throw new Error('SITE_URL is required to generate canonical metadata');
}

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Interactive JavaScript',
    template: '%s • Interactive JavaScript',
  },
  description: 'Visual explanations of JavaScript and React.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <MotionProvider>
          <Header />
          <main>{children}</main>
        </MotionProvider>
      </body>
    </html>
  );
}
```

该脚本是静态应用常量；绝不能把用户输入插入其中。使用严格的内容安全策略时，应将它移到外部预加载脚本，或者附加当前请求的 nonce，而不是开放不受限制的内联脚本。

### 让切换器保持同步

先渲染一个水合稳定的初始按钮，再读取绘制前脚本安装的主题：

```jsx
// src/components/ThemeToggle/ThemeToggle.js
'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'color-theme';

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;

  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // The theme still applies when storage is unavailable.
  }
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    const current =
      document.documentElement.dataset.theme === 'dark'
        ? 'dark'
        : 'light';
    setTheme(current);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    setTheme(nextTheme);
  }

  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  const label =
    theme === null
      ? 'Toggle color theme'
      : `Use ${nextTheme} theme`;

  return (
    <button
      type="button"
      disabled={theme === null}
      aria-label={label}
      onClick={toggleTheme}
    >
      {theme === null
        ? 'Theme'
        : theme === 'dark'
          ? 'Light mode'
          : 'Dark mode'}
    </button>
  );
}
```

服务端和客户端首次渲染都使用 `theme === null`，因此不会发生文本不匹配。随后 effect 会同步控件，但不会改变已经绘制的文档主题。

## 可选扩展：RSS feed

使用同一份经过验证的索引生成 feed。在构建阶段强制要求规范域名，并转义插入 XML 的每个值：

```js
// src/app/rss.xml/route.js
import {
  getBlogPostList,
  parsePublishedOn,
} from '@/helpers/file-helpers';

export const dynamic = 'force-static';

const BLOG_TITLE = 'Interactive JavaScript';
const BLOG_DESCRIPTION = 'Visual explanations of JavaScript and React.';

const XML_ENTITIES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
};

function escapeXml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) => XML_ENTITIES[character]
  );
}

function getSiteUrl() {
  const value = process.env.SITE_URL;

  if (!value) {
    throw new Error('SITE_URL is required to generate the RSS feed');
  }

  return new URL(value);
}

export async function GET() {
  const siteUrl = getSiteUrl();
  const posts = await getBlogPostList();

  const items = posts
    .map((post) => {
      const url = new URL(`/${encodeURIComponent(post.slug)}`, siteUrl);
      const publishedAt = parsePublishedOn(
        post.publishedOn
      ).toUTCString();

      return `
        <item>
          <title>${escapeXml(post.title)}</title>
          <description>${escapeXml(post.abstract)}</description>
          <link>${escapeXml(url)}</link>
          <guid isPermaLink="true">${escapeXml(url)}</guid>
          <pubDate>${publishedAt}</pubDate>
        </item>
      `;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0">
      <channel>
        <title>${escapeXml(BLOG_TITLE)}</title>
        <description>${escapeXml(BLOG_DESCRIPTION)}</description>
        <link>${escapeXml(siteUrl)}</link>
        ${items}
      </channel>
    </rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}
```

`SITE_URL` 应设置为类似 `https://example.com` 的生产值，不要依赖请求的 host header。测试中要把生成的响应解析为 XML；浏览器能显示它并不足以证明格式正确。

## 可选扩展：未找到行为

加载器只在 slug 无效或发生 `ENOENT` 时返回 `null`；权限和 I/O 错误仍然会作为真实错误暴露。文章页面把 `null` 转换为 `notFound()`。再添加根级 fallback：

```jsx
// src/app/not-found.js
import Link from 'next/link';

export const metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <main>
      <h1>Page not found</h1>
      <p>The requested article does not exist.</p>
      <Link href="/">Return to the article list</Link>
    </main>
  );
}
```

`notFound()` 还会注入 `noindex` 指令。但流式路由可能已经发送了包含 `200` 的响应头；Next.js 的[加载文件文档](https://nextjs.org/docs/app/api-reference/file-conventions/loading#status-codes)解释了其中区别。对于这套静态内容，`generateStaticParams` 与 `dynamicParams = false` 可以让路由器在等待文章渲染前拒绝未知 slug。

## 最终验证

运行仓库实际定义的脚本，不要假设 `next build` 会包含 lint：

```bash
npm run lint
npm test
npm run build
npm start
```

然后验证完整的生产行为：

1. 确认构建输出把每篇已知文章标记为已预渲染。
2. 打开每篇文章，验证标题、描述、canonical URL、代码主题和两个嵌入式小组件。
3. 请求一个未知 slug，同时检查状态码和 `noindex` 行为。
4. 在存储可用和被阻止的情况下分别重新加载浅色与深色模式。
5. 测试键盘导航、屏幕阅读器状态文本和减少动态效果。
6. 获取 `/rss.xml`，把它解析为 XML，并检查每个绝对 URL。
7. 检查包含小组件和不含小组件的文章各自的路由预取请求与客户端 JavaScript。

最终得到的是一条完整内容流水线：同一份经过验证的数据源驱动首页、路由、元数据、预渲染参数、未找到行为和 feed，而交互式 MDX 组件仍然保持为狭窄的客户端交互岛。
