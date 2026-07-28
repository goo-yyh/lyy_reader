# Choosing a Loading Strategy

Consider an e-commerce route, `/shop/[categorySlug]`, that reads products from a database:

```ts
export async function getProductsForCategory(categorySlug: string) {
  return db.product.findMany({
    where: {
      categories: {
        some: { slug: categorySlug },
      },
    },
  });
}
```

The data source can be slow or fail. The right loading strategy depends on where the data is needed, how often it changes, and whether browser interaction must update it continuously.

## Strategy 1: block the whole route

An async page can await the query directly:

```tsx
export default async function CategoryPage({ params }) {
  const { categorySlug } = await params;
  const products = await getProductsForCategory(categorySlug);

  return <ProductGrid products={products} />;
}
```

This is simple and produces server-rendered content. Without a route loading state, however, a navigation may appear unresponsive while the server works.

## Strategy 2: fetch in a Client Component

Client data libraries remain valuable when the browser owns the interaction:

- Polling or live updates.
- Optimistic mutations.
- Offline behavior.
- Infinite scrolling.
- Client-only filters that should not navigate.
- Shared client cache across mounted views.

The trade-off is that initial data may require JavaScript hydration and another request before it appears. Server-rendered HTML can mitigate this when the library supports preloaded or dehydrated data.

This is not an obsolete strategy. It solves a different lifetime from Server Component fetching.

## Strategy 3: stream server-rendered content

In the App Router, create a route-level fallback:

```tsx
// src/app/shop/[categorySlug]/loading.tsx
export default function Loading() {
  return <ProductGridSkeleton />;
}
```

Next.js places the page behind a Suspense boundary. Shared layouts can appear immediately, and the product grid streams when its Server Component is ready.

For finer control, move the slow work into a child:

```tsx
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

The header no longer waits for the product query. The query still runs on the server, and the result arrives as part of the streamed response.

## Add failure handling

`loading.tsx` does not handle rejected data. Add an error boundary for the route segment:

```tsx
// src/app/shop/[categorySlug]/error.tsx
'use client';

export default function ErrorView({ error, reset }) {
  return (
    <section role="alert">
      <h2>Products could not be loaded</h2>
      <p>Try again, or choose another category.</p>
      <button type="button" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
```

Log the server-side error with an error-reporting system. Production Server Component errors sent to the browser are intentionally sanitized.

## Decide about caching explicitly

Streaming changes *when UI arrives*; it does not define freshness.

With Cache Components enabled, leave fresh request-time work behind Suspense or mark reusable work with `"use cache"` and `cacheLife`.

Without Cache Components, configure individual `fetch` calls or database queries with the APIs for the previous caching model.

Document the choice next to the data function:

```text
product catalog: cached, invalidated after catalog mutations
inventory: request-time, never reused across requests
recommendations: cached briefly per category
```

The best result often combines strategies: a server-rendered and streamed initial view, followed by a client data library for highly interactive updates.

See the current Next.js guides for [data fetching](https://nextjs.org/docs/app/getting-started/fetching-data) and [loading UI](https://nextjs.org/docs/app/getting-started/linking-and-navigating).
