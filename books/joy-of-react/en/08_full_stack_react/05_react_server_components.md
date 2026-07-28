# React Server Components

React Server Components let part of a React tree execute outside the browser. They can read trusted data, await work during render, and return UI without sending their component implementation to the client bundle.

Framework integration is required because the bundler and router must understand the server/client module boundary. In the Next.js App Router, pages and layouts are Server Components by default.

## A server data component

A Server Component can access a data layer directly:

```tsx
import 'server-only';
import { db } from '@/lib/db';
import FavoriteButton from './FavoriteButton';

export default async function ProductList() {
  const products = await db.product.findMany({
    orderBy: { name: 'asc' },
  });

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          <span>{product.name}</span>
          <FavoriteButton productId={product.id} />
        </li>
      ))}
    </ul>
  );
}
```

This component can be `async` because it runs in the server component environment. The database module and its credentials stay out of the browser bundle. The `server-only` import turns an accidental client import into a build-time error.

Server Components cannot use state, Effects, browser APIs, or event handlers. The interactive button belongs in a Client Component:

```tsx
'use client';

import { useState } from 'react';

export default function FavoriteButton({
  productId,
}: {
  productId: string;
}) {
  const [favorite, setFavorite] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={favorite}
      onClick={() => setFavorite((current) => !current)}
    >
      {favorite ? 'Favorited' : `Favorite ${productId}`}
    </button>
  );
}
```

`'use client'` marks a **module boundary**. That file and everything it imports become part of the client module graph. It does not mean the component is omitted from server-generated HTML; on an initial visit, Next.js can prerender Client Components and hydrate them later.

There is no `'use server'` directive for declaring Server Components. `'use server'` marks Server Functions, which have a different purpose.

## RSC and SSR do different work

On the server, Next.js roughly performs two related operations:

1. Server Components render into an RSC payload. The payload contains their rendered result, references to Client Component modules, and serialized props.
2. The RSC payload and Client Components are used to produce HTML for the initial visit.

In the browser:

1. HTML provides an immediate, non-interactive view.
2. The RSC payload lets React reconcile the complete tree.
3. Client Component JavaScript hydrates the interactive islands.

On a later client navigation, the router can request a new RSC payload and merge it into the current tree while preserving unaffected Client Component state.

## Choosing the boundary

Use a Server Component when it needs to:

- Read a database, file, or internal service.
- Use secrets or privileged credentials.
- Keep a large non-interactive dependency out of the browser.
- Render static or streamed content without client state.

Use a Client Component when it needs:

- State, event handlers, or Effects.
- Browser APIs.
- A custom Hook that relies on client capabilities.
- React context as a provider or consumer.

Keep `'use client'` as low in the tree as practical. A page can remain a Server Component while importing a small interactive search box. Marking the page itself as client code would pull all of its imports into the client graph.

## Serializable props

Values crossing from a Server Component into a Client Component must be serializable by React. Strings, numbers, booleans, arrays, plain data objects, and supported built-in values are appropriate. Arbitrary class instances, DOM nodes, database clients, and ordinary function closures are not.

Serialization is also a security boundary. Never pass an entire database record simply because the component needs one label. Select and send the minimum safe fields:

```tsx
const account = await db.account.findUniqueOrThrow({
  where: { id: accountId },
  select: { displayName: true, plan: true },
});

return <AccountBadge account={account} />;
```

Server-only execution does not make rendered output secret. Anything returned as props or visible UI can be inspected by the user.

## Interleaving with slots

A Client Component cannot import a Server Component module and execute it in the browser. A Server Component can, however, render server content and pass the result through a slot such as `children`:

```tsx
// Modal.tsx
'use client';

import { useState } from 'react';

export default function Modal({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Open cart
      </button>
      {open && <dialog open>{children}</dialog>}
    </>
  );
}
```

```tsx
// page.tsx — a Server Component
import Cart from './Cart';
import Modal from './Modal';

export default function Page() {
  return (
    <Modal>
      <Cart />
    </Modal>
  );
}
```

`Page` owns both elements. The server renders `Cart`, then the RSC payload describes where its result belongs inside the interactive `Modal`. When `Modal` updates local state, it reuses the already supplied `children`; it does not execute `Cart` in the browser.

## Benefits and costs

Server Components can:

- Remove non-interactive component code and server-only dependencies from client JavaScript.
- Fetch data close to its source without a client fetch waterfall.
- Stream server work into a React tree.
- Keep privileged operations behind a server boundary.

They also add constraints:

- Data crossing the boundary must be serializable.
- Server and client module graphs must remain clean.
- A later server render still requires a network round trip.
- Caching and request-time behavior depend on the framework and deployment.

The goal is not to maximize the number of Server Components. It is to place authority, data access, and interaction in the correct environment.

See the [React Server Components reference](https://react.dev/reference/rsc/server-components) and [Next.js composition guide](https://nextjs.org/docs/app/getting-started/server-and-client-components).
