# Hydration

Server-rendered HTML is useful before React runs, but HTML alone cannot hold React state or event handlers. **Hydration** is the process that lets React attach to existing server-generated DOM and activate the Client Components inside it.

## Adopting existing DOM

A purely client-rendered root uses `createRoot` because React must create its DOM. A server-rendered root uses `hydrateRoot` because the DOM already exists:

```jsx
import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import App from './App.jsx';

hydrateRoot(
  document.querySelector('#root'),
  <StrictMode>
    <App />
  </StrictMode>
);
```

During hydration, React evaluates the client tree, associates it with the existing nodes, installs event handling, initializes state, and attaches refs. Frameworks such as Next.js call `hydrateRoot` internally.

Hydration does **not** mean that every server-rendered component runs again in the browser. Server Components have no browser module to hydrate. Only Client Components and their client-side dependencies need client JavaScript.

## The matching rule

The tree passed to `hydrateRoot` must initially produce the same output as the server render. React treats a mismatch as a bug; it does not promise to inspect and repair every different attribute.

Common causes include:

- Calling `Date.now()`, `Math.random()`, or a locale-sensitive formatter during render.
- Reading `window`, `localStorage`, media queries, or viewport size during the first render.
- Rendering different branches after checking `typeof window`.
- Returning request-specific data on the server but stale data on the client.
- Invalid HTML nesting that the browser repairs before React sees it.
- Browser extensions or external scripts changing the markup.

The rule is about the **first** client render. Later state updates are expected to change the DOM.

## A two-pass browser-only value

When the server cannot know a browser value, render a stable placeholder first and read the value in an Effect:

```jsx
'use client';

import { useEffect, useState } from 'react';

export default function SavedTheme() {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    setTheme(window.localStorage.getItem('theme') ?? 'light');
  }, []);

  if (theme === null) {
    return <span aria-busy="true">Loading preference…</span>;
  }

  return <span>Theme: {theme}</span>;
}
```

Both the server render and the first client render produce the loading placeholder. The Effect runs only after hydration in the browser, so the later update is valid.

This approach has a visible second pass. Choose a placeholder that preserves layout, or move data to a cookie when the server legitimately needs the preference for its first render.

## Narrow escape hatches

`suppressHydrationWarning` can silence an unavoidable text or attribute mismatch one level deep, such as a timestamp that truly cannot match. It does not fix the underlying data flow, and React will not necessarily patch the mismatched content.

Disabling server rendering for a small browser-only widget can also be appropriate, but it gives up initial HTML for that subtree. Use it for components that fundamentally depend on a browser environment, not as a general mismatch repair.

The preferred order is:

1. Make the initial output deterministic.
2. Move browser-only reads into Effects or event handlers.
3. Provide server-known data explicitly when possible.
4. Use an escape hatch only for a genuinely unavoidable boundary.

See the [`hydrateRoot` reference](https://react.dev/reference/react-dom/client/hydrateRoot) for the API and mismatch caveats.
