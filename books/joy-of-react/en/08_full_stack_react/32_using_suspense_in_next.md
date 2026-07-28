# Using Suspense in Next.js

The App Router exposes Suspense at two useful levels:

- `loading.tsx` creates a route-segment loading state.
- An explicit `<Suspense>` boundary controls a smaller subtree.

Use both when the page needs an immediate navigation response and a more precise reveal sequence.

## Route-level loading UI

Place `loading.tsx` beside the route's `page.tsx`:

```text
app/
└── shop/
    └── [categorySlug]/
        ├── loading.tsx
        ├── error.tsx
        └── page.tsx
```

```tsx
// app/shop/[categorySlug]/loading.tsx
export default function Loading() {
  return <ProductGridSkeleton />;
}
```

Next.js automatically places the page and nested content behind a Suspense boundary. The loading UI can be prefetched, so navigation to a dynamic route can respond immediately while the server prepares the page. Shared parent layouts stay visible and interactive.

Keep this fallback lightweight and stable. It should not perform the same slow work as the page.

## Component-level streaming

A route-level skeleton can hide too much. Move slow work into an async Server Component and wrap it near the data access:

```tsx
// app/shop/[categorySlug]/page.tsx
import { Suspense } from 'react';

async function ProductResults({ categorySlug }) {
  const products = await getProductsForCategory(categorySlug);
  return <ProductGrid products={products} />;
}

export default async function CategoryPage({ params }) {
  const { categorySlug } = await params;

  return (
    <main>
      <CategoryHeader categorySlug={categorySlug} />
      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductResults categorySlug={categorySlug} />
      </Suspense>
    </main>
  );
}
```

In current Next.js, `params` and other Request APIs are asynchronous. Check the installed version when maintaining older code.

Place boundaries as close as practical to uncached or request-time work. A layout that awaits slow runtime data before reaching the page can still block a same-segment `loading.tsx`.

## Cache Components

When `cacheComponents: true` is enabled, Next.js enforces the distinction:

- Work that can finish during prerendering enters the static shell.
- Reusable asynchronous work can opt into `"use cache"`.
- Uncached or request-time work must be behind Suspense.

```tsx
import { Suspense } from 'react';
import { cookies } from 'next/headers';

async function AccountMenu() {
  const session = (await cookies()).get('session')?.value;
  return <Menu session={session} />;
}

export default function Header() {
  return (
    <header>
      <Logo />
      <Suspense fallback={<MenuSkeleton />}>
        <AccountMenu />
      </Suspense>
    </header>
  );
}
```

Without Cache Components, Suspense still streams async Server Components, but the previous caching and route configuration rules apply. Do not mix examples from the two models without naming which model they target.

## Error boundaries

Add `error.tsx` for uncaught errors in a route segment:

```tsx
// app/shop/[categorySlug]/error.tsx
'use client';

import { useEffect } from 'react';

export default function ErrorView({ error, reset }) {
  useEffect(() => {
    reportError(error);
  }, [error]);

  return (
    <section role="alert">
      <h2>We could not load this category</h2>
      <button type="button" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
```

`error.tsx` must be a Client Component. `reset()` attempts to render the protected segment again.

An error boundary in a segment does not catch an error thrown by that segment's own layout, because the boundary is nested inside the layout. Put the boundary in a parent segment, or use `app/global-error.tsx` for the root layout. A global error component must provide its own `<html>` and `<body>`.

Expected failures such as validation errors or missing records should be represented explicitly. Use `notFound()` for missing resources and return structured errors from Server Actions; reserve error boundaries for uncaught exceptions.

## Avoid common mistakes

- `loading.tsx` does not make slow work cached.
- `<Suspense>` does not turn an effect-based client fetch into a suspending fetch.
- One boundary around the root can hide useful shared UI.
- Too many tiny boundaries can create distracting reveal churn.
- A fallback without stable dimensions can increase layout shift.
- A streamed response can still be buffered by deployment infrastructure.

Verify with a production build, a throttled connection, and both direct and client-side navigation.

See the current Next.js guides for [linking and navigation](https://nextjs.org/docs/app/getting-started/linking-and-navigating), [data fetching](https://nextjs.org/docs/app/getting-started/fetching-data), and [error handling](https://nextjs.org/docs/app/getting-started/error-handling).
