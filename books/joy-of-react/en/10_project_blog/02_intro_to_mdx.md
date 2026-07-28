# MDX: Content That Can Embed Components

Markdown is optimized for prose. It gives authors a compact syntax for paragraphs, headings, lists, links, and code:

```md
## Remainders

`17 % 5` evaluates to **2**.
```

MDX is a superset of Markdown that also accepts JSX:

```mdx
## Explore the operation

Change both values and watch the remainder:

<DivisionGroupsDemo initialDividend={17} initialDivisor={5} />
```

The compiler turns the document into a React component. Ordinary Markdown elements become React elements, and `DivisionGroupsDemo` is resolved from an explicit component map. The result is still a document, but selected sections can be interactive.

## Content as data and content as code

A conventional CMS treats an article as data. The application fetches structured fields and decides how to render them. This works well when non-developers edit content, workflows require approval, or the same content is consumed by several clients.

Repository-owned MDX treats an article partly as code. It offers:

- versioned changes alongside the component implementation;
- direct composition with an approved set of React components;
- build-time validation and preview;
- strong control over typography and syntax highlighting.

It also inherits costs associated with code:

- authors need a repository workflow;
- a broken import or expression can fail a build;
- migrations may be required when component APIs change;
- arbitrary MDX must be treated as executable input.

The choice is architectural, not ideological. A product can use a CMS for general articles and reserve MDX for interactive lessons.

## Metadata belongs beside the document

Articles usually need a title, abstract, publication date, and slug. One common convention is YAML frontmatter:

```md
---
title: Understanding the Modulo Operator
abstract: A visual model for quotients and remainders.
publishedOn: 2026-07-28
---

The modulo operator returns the remainder after integer division.
```

Frontmatter is not part of core Markdown or MDX. A parser such as `gray-matter` separates it from the document body:

```js
import matter from 'gray-matter';

const { data: frontmatter, content } = matter(rawFile);
```

The parse step should validate the result instead of trusting stringly typed fields. In particular, parse dates deliberately, reject duplicate slugs, and report the filename that contains invalid data.

MDX can alternatively export JavaScript values:

```mdx
export const metadata = {
  title: 'Understanding the Modulo Operator',
  publishedOn: '2026-07-28',
}

# Understanding the Modulo Operator
```

ES module exports work naturally when MDX files are imported by the bundler. Frontmatter is often more convenient when the application discovers raw files with the file system. Pick one canonical representation; duplicating metadata in both forms creates drift.

## The component map is an API

An MDX renderer receives a map of names and element overrides:

```jsx
const components = {
  pre: CodeSnippet,
  DivisionGroupsDemo,
  CircularColorsDemo,
};

<MDXRemote source={content} components={components} />
```

This map is the public API available to authors. Stable names, documented props, and backwards-compatible changes matter because every article can depend on them. Avoid exposing a broad application namespace “just in case”; a small allowlist is easier to review and secure.

Element overrides can also enforce consistent semantics. A custom `a` component can distinguish internal and external navigation, while a custom `pre` component can centralize highlighting and copy controls. Preserve the original element's accessibility rather than replacing it with a visually similar but semantically weaker component.

## Server and client boundaries

MDX rendered in the App Router can be a Server Component. Most prose produces no client JavaScript. An embedded interactive component adds a client boundary only where needed:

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

Props crossing from the server-rendered MDX tree into this component must be serializable. Pass strings, numbers, booleans, arrays, and plain objects; do not pass server-only functions or Node resources.

## The trust boundary

MDX can evaluate JavaScript. It is safe only when the content is trusted to run with the application's privileges. Do not compile user submissions or arbitrary remote documents as MDX. For untrusted content, use a Markdown pipeline that disables raw HTML and sanitizes the resulting tree, or define a constrained content schema that cannot execute code.

The [MDX documentation](https://mdxjs.com/docs/what-is-mdx/) explains the language model. The next chapter focuses on the integration choices specific to Next.js.
