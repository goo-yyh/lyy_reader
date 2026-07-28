# Server Rendering Gotchas

Server rendering evaluates components in an environment without a browser DOM. Client Components can participate in that initial render, so `'use client'` does not make `window`, `document`, or `localStorage` available during render.

Two rules prevent most SSR failures:

1. Browser-only capabilities must be used in a browser-only phase.
2. The server output and first client output must match.

## Persisted browser state

This initializer is unsafe during server rendering:

```tsx
const [count, setCount] = useState(() => {
  return Number(window.localStorage.getItem('count') ?? 0);
});
```

The server has no `window`. Guarding the call with `typeof window` avoids that exception but can create a hydration mismatch when the browser returns a different count.

Use a deterministic first state and read storage after hydration:

```tsx
'use client';

import { useEffect, useState } from 'react';

export default function PersistentCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem('count');
    setCount(saved === null ? 0 : Number(saved));
  }, []);

  useEffect(() => {
    if (count !== null) {
      window.localStorage.setItem('count', String(count));
    }
  }, [count]);

  if (count === null) {
    return (
      <button type="button" disabled aria-busy="true">
        Loading count…
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setCount((current) => current + 1)}
    >
      Count: {count}
    </button>
  );
}
```

The server and first browser render both produce the disabled placeholder. The Effect reads browser storage, then a normal state update renders the saved value.

If the preference affects the whole initial page, storing a safe representation in a Cookie may be better. The server can read the Cookie and render the correct first state without a second pass.

## Nondeterministic render output

The following values often differ between server render and hydration:

- Current time and random numbers.
- Locale or time zone chosen implicitly by the host.
- Viewport size, media-query results, and device capabilities.
- Data fetched independently at two different times.

Pass a server-generated value as a prop when it represents one request. For a live clock, render a stable placeholder and start the clock in an Effect. For random IDs used by labels and inputs, use React’s `useId` rather than `Math.random()`.

`suppressHydrationWarning` is a one-level escape hatch for unavoidable text or attribute differences. It should not hide a mismatch that can be designed away.

## Invalid HTML

Browsers repair invalid nesting before React hydrates. For example, a `<div>` cannot remain inside a `<p>` exactly as written. React then sees a DOM tree different from the server’s intended tree.

Use semantic HTML and validate nesting. The console component stack usually points near the mismatch, but the actual invalid ancestor may be higher in the tree.

## Browser-dependent third-party modules

Some packages read `window` at module initialization, before any component Effect can run. Wrapping their component in an Effect is too late because the import has already executed.

When a widget fundamentally cannot render on the server, isolate it behind a client-only dynamic import:

```tsx
'use client';

import dynamic from 'next/dynamic';

const BrowserMap = dynamic(() => import('./BrowserMap'), {
  ssr: false,
  loading: () => <p>Loading map…</p>,
});

export default function MapPanel() {
  return <BrowserMap />;
}
```

This gives up server HTML for that widget, so it should be a narrow boundary. Prefer a library that supports SSR when the widget contains important initial content.

## Effects and layout Effects

Effects do not run during server rendering. That makes them appropriate for subscriptions and browser synchronization, but not for data required to produce useful initial HTML.

`useLayoutEffect` also cannot run on the server. If a component is visually broken until a layout Effect measures the DOM, either provide a stable server layout, render a placeholder, or isolate the component from SSR.

## Debugging sequence

When SSR or hydration fails:

1. Read both the server terminal and browser console.
2. Reduce the warning to the smallest component.
3. Compare server source with the first client render, not with the DOM after Effects.
4. Search render paths and module top levels for browser APIs, time, randomness, and locale-sensitive work.
5. Validate HTML nesting.
6. Check whether extensions or external scripts mutate the page.
7. Fix the data flow before reaching for suppression or `ssr: false`.

Production builds can reveal boundaries hidden by development behavior. Finish by running `npm run build` and testing the built server.

The matching guarantees and escape hatches are defined in the [`hydrateRoot` reference](https://react.dev/reference/react-dom/client/hydrateRoot).
