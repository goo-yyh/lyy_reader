# Complete Project Solution

This solution keeps the original seven-exercise progression but updates the implementation for a current App Router application. It uses local frontmatter-driven files, so it selects an RSC-compatible raw-MDX evaluator rather than the import-based `@next/mdx` path.

Install the server-only content tools, the MDX renderer, syntax highlighter, and animation library:

```bash
npm install gray-matter next-mdx-remote-client server-only shiki motion
```

Pin versions in the lockfile and confirm that the chosen releases support the installed Node.js, React, and Next.js versions. MDX is executable input, so this architecture is only for repository-owned content.

Each file in `content/` uses this shape:

```md
---
title: Understanding the Modulo Operator
abstract: A visual model for quotients and remainders.
publishedOn: 2026-07-28
---

# Understanding the Modulo Operator

The modulo operator returns the remainder after integer division.
```

## Exercise 1: Homepage list of posts

### Build a validated content index

Keep Node APIs in a module that can never enter the client graph. The loader validates both the route slug and the metadata:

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

`cache` deduplicates `loadBlogPost` calls made while React handles the same server request. It is not a durable cross-request content cache. The current semantics are documented in the React [`cache` reference](https://react.dev/reference/react/cache).

The homepage remains a Server Component:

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

Use the slug as the React key because it represents content identity. An array index would make identity depend on the current sort order.

## Exercise 2: Displaying MDX

### Register the authoring API

The component map defines every custom name that an article may use:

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

### Render the dynamic article route

The article page validates missing content before rendering, and it prerenders every known local slug:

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

In current App Router versions, `params` is a promise. `dynamicParams = false` makes slugs omitted from `generateStaticParams` resolve as not found. This is appropriate for repository content that changes only after a new build; remove it when new slugs must appear at runtime.

The original `next-mdx-remote` package used by older versions of this project is archived. The maintained fork's [RSC documentation](https://github.com/ipikuka/next-mdx-remote-client#the-part-associated-with-nextjs-app-router) should be checked whenever dependencies are upgraded.

## Exercise 3: Adding metadata

Define a default title and a template in the root layout:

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

Then derive article metadata from the same validated post:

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

The parent layout applies the title template, so the page returns only the article title. Because the loader uses `cache`, metadata generation and page rendering can share the file read during one request. The current title-template and async-parameter behavior is described in the Next.js [`generateMetadata` reference](https://nextjs.org/docs/app/api-reference/functions/generate-metadata).

`metadataBase` comes from a required deployment environment variable rather than an arbitrary request host. This also makes a missing production origin fail loudly instead of silently generating localhost canonical URLs.

## Exercise 4: Highlighted code snippets

Shiki can run in a Server Component, so its parser and grammars do not need to enter the client bundle. An MDX code fence normally compiles to `pre > code`; the override extracts the language class and source text:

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

Apply the theme variables Shiki emits and preserve horizontal scrolling:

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

Unknown language labels fall back to plain text instead of failing an article build. If authors need aliases not present in `bundledLanguages`, define and test an explicit alias map.

## Exercise 5: Animated division widget

### 5A: Render an embedded Client Component

The MDX page remains a Server Component. The interactive widget defines its own client boundary. If it is below the fold, a small client wrapper can lazy-load its implementation:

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

Keeping `dynamic()` inside a Client Component makes the split point explicit. Do not set `ssr: false` unless the implementation genuinely depends on browser-only APIs during render; server-rendered controls provide useful initial HTML. For an above-the-fold widget, an eager Client Component may be the better trade-off.

### 5B: Model groups and animate layout changes

Derive complete groups and the remainder from two pieces of state. `useId` namespaces `layoutId` values, allowing more than one copy of the widget on the page:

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

Motion's [`LayoutGroup` documentation](https://motion.dev/docs/react-layout-group) explains why the group ID is important: `layoutId` values otherwise share a global namespace.

Wrap animated application content in a Client Component that respects the operating-system preference:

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

With `reducedMotion="user"`, Motion disables transform and layout animations when the user requests reduced motion. The semantic status text still updates, so the explanation does not depend on movement.

### 5C: Keep remainder order logical

The remainder array stays in increasing DOM order. If the design needs the dots to stack from the opposite edge, change only the visual flow:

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

Do not call `.reverse()` on a shared derived array during render; it mutates the array and makes later reasoning harder. CSS can control presentation while DOM order preserves a predictable data model.

## Exercise 6: Circular colors widget

The selected index is `elapsed % COLORS.length`. The interval exists only while playback is active, uses a functional state update, and always cleans itself up:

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

Export it through an explicit client boundary:

```jsx
// src/components/CircularColorsDemo/index.js
'use client';

export { default } from './CircularColorsDemo';
```

Starting playback does not increment immediately; the first change occurs after one interval. Pausing triggers effect cleanup, and resetting returns both the timer state and the visible index to their initial values.

## Exercise 7: Flicker-free dark mode

For a fully static blog, the server cannot read `localStorage`. A small pre-paint script can choose the stored or system theme before CSS paints the document. React then reads the established DOM value after hydration.

### Define theme tokens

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

### Initialize before paint

The final root layout also places the reduced-motion provider inside `body`, while still keeping `html` and `body` as the required root elements:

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

The script is a static application constant; never interpolate user input into it. With a strict Content Security Policy, move it to an external preloaded script or attach the request's nonce rather than enabling unrestricted inline scripts.

### Keep the toggle synchronized

Render a hydration-stable initial button, then read the theme installed by the pre-paint script:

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

The server and first client render both use `theme === null`, avoiding a text mismatch. The effect then synchronizes the control without changing the already-painted document theme.

## Optional extension: RSS feed

Generate the feed from the same validated index. Require a canonical origin at build time and escape every value inserted into XML:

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

`SITE_URL` should be a production value such as `https://example.com`, without relying on a request's host header. Parse the generated response as XML in a test; a browser displaying it is not sufficient validation.

## Optional extension: not-found behavior

The loader returns `null` only for an invalid slug or `ENOENT`; permission and I/O failures still surface as real errors. The article page turns `null` into `notFound()`. Add a root fallback:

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

`notFound()` also injects a `noindex` directive. With a streamed route, however, headers may already contain `200`; the Next.js [loading-file documentation](https://nextjs.org/docs/app/api-reference/file-conventions/loading#status-codes) explains this distinction. For this static collection, `generateStaticParams` plus `dynamicParams = false` lets the router reject unknown slugs without waiting for article rendering.

## Final validation

Run the scripts defined by the repository rather than assuming `next build` includes linting:

```bash
npm run lint
npm test
npm run build
npm start
```

Then validate the complete production behavior:

1. Confirm build output marks each known article as prerendered.
2. Open every article and verify title, description, canonical URL, code theme, and both embedded widgets.
3. Request an unknown slug and inspect both the status and `noindex` behavior.
4. Reload light and dark modes with storage enabled and blocked.
5. Test keyboard navigation, screen-reader status text, and reduced motion.
6. Fetch `/rss.xml`, parse it as XML, and check every absolute URL.
7. Inspect route-prefetch requests and client JavaScript for articles with and without widgets.

This produces a complete content pipeline: one validated source drives the homepage, routes, metadata, prerendered parameters, not-found behavior, and feed, while interactive MDX components remain narrow client-side islands.
