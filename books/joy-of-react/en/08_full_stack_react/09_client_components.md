# Client Components

Client Components add browser-side capabilities to an App Router tree. They can hold state, run Effects, register event handlers, consume context, and use browser APIs.

The name describes the module boundary, not the initial rendering location. On a first visit, Next.js can use a Client Component to generate HTML on the server and then hydrate it in the browser. Its module also ships to the browser so later updates can run there.

## Declaring a client boundary

Place `'use client'` before imports in the file that starts the client module graph:

```tsx
'use client';

import { useState } from 'react';

export default function DisclosureButton() {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      aria-expanded={open}
      onClick={() => setOpen((current) => !current)}
    >
      {open ? 'Hide details' : 'Show details'}
    </button>
  );
}
```

Every module imported by this file is part of the client graph. Imported components do not each need another directive.

This also means the boundary should be deliberate. If a large page is marked `'use client'` only because one button needs state, all modules imported by the page become candidates for the client bundle. Extracting the button usually keeps the boundary smaller.

## Server data, client interaction

The common pattern is to fetch trusted data in a Server Component and pass only the safe fields required by an interactive Client Component:

```tsx
// page.tsx — a Server Component
import FavoriteToggle from './FavoriteToggle';
import { getProduct } from '@/lib/products';

export default async function ProductPage() {
  const product = await getProduct('42');

  return (
    <main>
      <h1>{product.name}</h1>
      <FavoriteToggle
        productId={product.id}
        initialFavorite={product.isFavorite}
      />
    </main>
  );
}
```

```tsx
// FavoriteToggle.tsx
'use client';

import { useState } from 'react';

export default function FavoriteToggle({
  productId,
  initialFavorite,
}: {
  productId: string;
  initialFavorite: boolean;
}) {
  const [favorite, setFavorite] = useState(initialFavorite);

  return (
    <button
      type="button"
      aria-pressed={favorite}
      onClick={() => setFavorite((current) => !current)}
    >
      {favorite ? 'Remove favorite' : `Favorite ${productId}`}
    </button>
  );
}
```

The props crossing this boundary must be serializable by React. Do not pass a database client, a DOM node, an arbitrary class instance, or an ordinary server closure.

Local state updates the interface immediately. Persisting the favorite requires a separate trusted mutation, such as a Server Function or Route Handler, with authorization enforced on the server. A client state update by itself is not persistence.

## Exercise: reveal a server value

Suppose a server-side data function provides a visit count. The UI should hide or reveal the number when clicked.

A tempting implementation is to import the data module into a component and then add `'use client'` for state. That fails because the data module may depend on a database driver, file system, or credentials that cannot enter the client graph.

Keep the read on the server:

```tsx
// HitCounter.tsx — a Server Component
import 'server-only';
import { getVisitCount } from '@/lib/visits';

export default async function HitCounter() {
  const count = await getVisitCount();
  return count.toLocaleString('en-US');
}
```

Keep the toggle in a small Client Component:

```tsx
// CensoredValue.tsx
'use client';

import { useState, type ReactNode } from 'react';

export default function CensoredValue({
  children,
}: {
  children: ReactNode;
}) {
  const [revealed, setRevealed] = useState(false);

  return (
    <button
      type="button"
      aria-label={revealed ? 'Hide visit count' : 'Reveal visit count'}
      className={revealed ? undefined : 'censored'}
      onClick={() => setRevealed((current) => !current)}
    >
      {children}
    </button>
  );
}
```

Compose them in a Server Component:

```tsx
// page.tsx — a Server Component
import CensoredValue from './CensoredValue';
import HitCounter from './HitCounter';

export default function HomePage() {
  return (
    <main>
      <h1>Welcome</h1>
      <p>
        You are visitor number{' '}
        <CensoredValue>
          <HitCounter />
        </CensoredValue>
        .
      </p>
    </main>
  );
}
```

`HomePage` owns both elements. React renders `HitCounter` on the server and passes its rendered result through the `children` slot. `CensoredValue` can re-render in the browser without importing or executing the server module.

Do not increment a durable counter as a side effect of component rendering. Rendering may happen during builds, retries, prefetches, or multiple requests. Record the visit in an explicit request or mutation boundary, then let the component read the resulting value.

## Browser APIs still require the right phase

A Client Component is eligible to run in the browser, but its initial render may also be used for server-generated HTML. Reading `window` during render can therefore fail. Read browser values in an event handler or Effect and keep the first output deterministic.

## Providers and third-party packages

React context is unavailable in Server Components. Put the provider in a Client Component, accept `children`, and render that provider as deep as practical from a server layout.

If a third-party component uses state or context but does not declare its own boundary, create a small Client Component wrapper and import the library there. This avoids turning a larger server tree into client code.

The current boundary and composition rules are documented in [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components).
