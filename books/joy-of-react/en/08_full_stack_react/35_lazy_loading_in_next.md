# Lazy Loading in Next.js

Next.js supports `React.lazy` and provides `next/dynamic`, a convenience API that combines dynamic imports with loading behavior.

```tsx
'use client';

import dynamic from 'next/dynamic';

const Chart = dynamic(
  () => import('./chart'),
  {
    loading: () => <ChartSkeleton />,
  }
);
```

The import loader must be declared explicitly so Next.js can associate the module with its generated chunk and preload it. Keep the `dynamic()` call at module scope.

## Client Components are the main target

Server Components are automatically split as part of the server module graph. Lazy loading in the App Router primarily reduces JavaScript for Client Components and browser-only libraries.

```tsx
'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';

const SettingsPanel = dynamic(
  () => import('./settings-panel')
);

export default function AccountMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Settings
      </button>
      {open && <SettingsPanel />}
    </>
  );
}
```

When a Server Component dynamically imports a Client Component, automatic client code splitting is not currently guaranteed. Place the `dynamic()` boundary in a Client Component when splitting behavior matters, and verify the generated bundles.

## Disable prerendering only when necessary

Client Components are prerendered on the server by default. A browser-only dependency that accesses `window` at module initialization may require:

```tsx
'use client';

import dynamic from 'next/dynamic';

const BrowserMap = dynamic(
  () => import('./browser-map'),
  {
    ssr: false,
    loading: () => <MapSkeleton />,
  }
);
```

`ssr: false` is only supported from a Client Component. It is not allowed in a Server Component.

This option removes the component's real content from the server-rendered HTML. Use it as a compatibility boundary, not as the default fix for hydration mistakes. Prefer a server-safe module when possible, or move browser API access into an effect.

## Named exports

Select a named export from the module Promise:

```ts
const SalesChart = dynamic(() =>
  import('./charts').then((module) => module.SalesChart)
);
```

## Load a library at the interaction point

Not every dynamic import needs to produce a component:

```tsx
'use client';

import { useState } from 'react';

export default function SearchBox({ items }) {
  const [results, setResults] = useState([]);

  async function handleChange(event) {
    const query = event.currentTarget.value;

    if (!query) {
      setResults([]);
      return;
    }

    const { default: Fuse } = await import('fuse.js');
    const fuse = new Fuse(items, { keys: ['name'] });
    setResults(fuse.search(query));
  }

  return (
    <>
      <input type="search" onChange={handleChange} />
      <SearchResults results={results} />
    </>
  );
}
```

The search library is requested only after it is needed. For rapid input, cache the module Promise or debounce the work so repeated events do not create unnecessary computation.

## `dynamic` or `React.lazy`?

Use `next/dynamic` when its `loading` option or `ssr: false` behavior matches the requirement. Use `React.lazy` with an explicit Suspense boundary when several lazy components should reveal as a group or when framework-independent React code is preferable.

Both approaches need:

- A meaningful loading state.
- An error boundary for chunk failures.
- Stable layout dimensions.
- Measurement of the real client bundle and interaction.

See the current Next.js [lazy-loading guide](https://nextjs.org/docs/app/guides/lazy-loading). The behavior is version-sensitive, especially across Server and Client Component boundaries.
