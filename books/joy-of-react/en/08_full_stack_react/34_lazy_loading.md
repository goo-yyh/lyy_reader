# Lazy Loading

Lazy loading defers code until a component is first rendered. It is useful when a large Client Component is optional, below the fold, or reachable only after an interaction.

A static import normally places a module in the current bundle graph:

```js
import MarkdownPreview from './markdown-preview.js';
```

React's `lazy` API creates a lazy component around a dynamic import:

```js
import { lazy } from 'react';

const MarkdownPreview = lazy(
  () => import('./markdown-preview.js')
);
```

The bundler can split `markdown-preview.js` and its dependencies into another client chunk. React does not call the loader until the component is rendered for the first time.

## Pair `lazy` with Suspense

Rendering a lazy component while its module is unavailable suspends. Provide a nearby fallback:

```jsx
'use client';

import { lazy, Suspense, useState } from 'react';

const MarkdownPreview = lazy(
  () => import('./markdown-preview.js')
);

export default function Editor() {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setShowPreview((current) => !current)}
      >
        {showPreview ? 'Hide preview' : 'Show preview'}
      </button>

      {showPreview && (
        <Suspense fallback={<PreviewSkeleton />}>
          <MarkdownPreview />
        </Suspense>
      )}
    </>
  );
}
```

The first click may show the fallback while the chunk downloads and executes. React caches both the loader Promise and the resolved component, so hiding and showing it again does not normally reload the module.

Use an error boundary as well. A failed chunk request is a rejection, not an indefinitely pending state:

```jsx
<ErrorBoundary fallback={<PreviewLoadError />}>
  <Suspense fallback={<PreviewSkeleton />}>
    <MarkdownPreview />
  </Suspense>
</ErrorBoundary>
```

## Export requirements

`lazy` renders the module's `default` export:

```jsx
// markdown-preview.js
export default function MarkdownPreview() {
  return <article />;
}
```

For a named export, map the imported module:

```js
const Chart = lazy(() =>
  import('./charts.js').then((module) => ({
    default: module.Chart,
  }))
);
```

Declare lazy components at module scope, not inside another component:

```jsx
// Wrong: creates a new component type and can reset state.
function Editor() {
  const Preview = lazy(() => import('./preview.js'));
  return <Preview />;
}
```

The import path should be statically analyzable by the build tool. An explicit path lets it determine which chunk to create. Framework-specific dynamic import APIs can impose additional restrictions.

## Choose useful boundaries

Good candidates include:

- A modal that may never open.
- A charting or rich-text editor package.
- An administration panel outside the primary flow.
- A large visualization below the initial viewport.

Do not lazy-load every small component. Each extra chunk adds request, scheduling, and fallback complexity. A component required for the first useful view may perform better in the initial bundle.

Lazy loading is a hypothesis to measure:

1. Record the route's transferred and executed JavaScript.
2. Identify a large optional module and its import chain.
3. Split it behind a meaningful interaction or boundary.
4. Re-measure loading, interaction latency, and cache behavior.
5. Test chunk failures and slow connections.

## Relationship to server rendering

Lazy loading primarily controls Client Component code. A framework can still prerender a Client Component's initial HTML on the server, while sending its JavaScript in a separate client chunk.

This differs from streaming:

- **Streaming** prevents slow server-rendered content from blocking the whole HTML response.
- **Lazy loading** postpones client JavaScript code.
- **Server Components** avoid sending their implementation code to the browser at all.

These tools can be combined, but they solve different bottlenecks. First decide whether the delay is data on the server, code in the browser, or both.

Images, iframes, and other resources also have native lazy-loading mechanisms. For example:

```html
<img
  src="/animals/panda.jpg"
  alt="A panda eating bamboo"
  loading="lazy"
  width="800"
  height="600"
/>
```

Reserve dimensions to prevent layout shift, and do not lazy-load the image that is likely to become the page's largest contentful paint.

See the official React [`lazy` reference](https://react.dev/reference/react/lazy).
