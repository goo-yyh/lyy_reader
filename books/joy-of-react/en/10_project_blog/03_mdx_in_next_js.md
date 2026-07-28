# MDX in Next.js

Next.js supports more than one sound MDX architecture. Choose based on where the content lives and whether the application needs to discover documents dynamically.

| Requirement | Suitable approach |
| --- | --- |
| Local MDX imported as modules or used as routes | Official `@next/mdx` integration |
| Repository-owned raw MDX loaded by slug | An RSC-compatible MDX evaluator |
| Untrusted user-authored content | Sanitized Markdown, not executable MDX |

The current official guide is [How to use Markdown and MDX in Next.js](https://nextjs.org/docs/app/guides/mdx). Check it against the installed Next.js version when upgrading because compiler and bundler behavior can change.

## Option 1: local imports with `@next/mdx`

Install the official integration:

```bash
npm install @next/mdx @mdx-js/loader @mdx-js/react @types/mdx
```

Enable `.mdx` as a page or import extension:

```js
// next.config.mjs
import createMDX from '@next/mdx';

const withMDX = createMDX();

export default withMDX({
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
});
```

App Router projects also require `mdx-components.tsx` at the project root, or inside `src` when the project uses a `src` directory:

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

An MDX file can then be imported like a component:

```tsx
import Article from '@/content/modulo-operator.mdx';

export default function Page() {
  return <Article />;
}
```

This path gives the bundler full knowledge of the content graph. It is a strong default for a small set of local documents and allows explicit imports inside trusted MDX.

## Option 2: raw MDX selected by slug

Some blogs keep files in a content directory, discover them with `fs`, parse frontmatter, and select a file using the route slug. This requires an evaluator that accepts an MDX string.

The historical `next-mdx-remote` repository is archived. For a new React 19 application, use a maintained implementation compatible with the installed React and Next.js versions, or adopt the official import-based approach. The actively maintained [`next-mdx-remote-client`](https://github.com/ipikuka/next-mdx-remote-client) exposes an RSC entry point:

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

This approach makes the content loader responsible for:

- accepting only a validated slug, never an arbitrary path;
- keeping all file-system access in server-only modules;
- parsing and validating frontmatter;
- turning missing files into an expected `notFound()` result;
- compiling only trusted content;
- defining the complete component allowlist.

## Safe file resolution

Never concatenate an unchecked route value into a path. Reject anything outside the slug grammar before resolving a file:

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

The allowlist makes traversal strings such as `../secrets` invalid before a file-system operation occurs. A content index derived from filenames provides an additional constraint: routes should load only slugs present in that index.

## Interactive components remain explicit

Raw MDX evaluators generally do not resolve arbitrary application imports from the document. Instead, register interactive components in one place:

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

Then author the document against that stable API:

```mdx
<DivisionGroupsDemo initialDividend={17} initialDivisor={5} />
```

`DivisionGroupsDemo` can be a Client Component even when the page and MDX renderer are Server Components. The server produces the document shell; React hydrates only the interactive island.

## Choosing deliberately

Prefer `@next/mdx` when static imports and file-based routes meet the requirements. Use a raw-string evaluator when frontmatter-driven discovery and a dynamic content directory are important enough to justify the extra trust and validation work. Avoid choosing a package only because an older example used it: maintenance status, React compatibility, security advisories, and the current Next.js compiler all need to be checked during upgrades.
