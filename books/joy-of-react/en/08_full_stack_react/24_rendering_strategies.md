# Rendering Strategies

“Server-rendered” does not say *when* the server produced the result or *how long* that result is reused. Keep three decisions separate:

1. **Render time:** ahead of a request or during a request.
2. **Reuse:** uncached, time-based, or invalidated on demand.
3. **Delivery:** one complete response or progressively streamed chunks.

A route can have a prerendered shell, cached data, and request-time personalized sections at the same time.

## Prerendering and request-time rendering

Prerendering creates output before a specific request, either during a build or during revalidation. The result can be served quickly and shared.

Request-time rendering runs when a request arrives. It is required for values such as request cookies, headers, or truly fresh data.

Development mode is optimized for iteration and can mask caching behavior. Use a production build and inspect its route summary when verifying a rendering strategy.

## Two current Next.js caching models

Rendering and caching defaults changed across Next.js releases. First check the installed version and `next.config.*`.

### Cache Components enabled

Next.js 16 provides an opt-in model:

```js
// next.config.mjs
const nextConfig = {
  cacheComponents: true,
};

export default nextConfig;
```

With this model:

- Pages are dynamic by default.
- Next.js still prerenders every part of the tree that can complete synchronously into a static shell.
- Uncached asynchronous work and request-time APIs must be placed behind `<Suspense>`.
- Add `"use cache"` to functions or components whose results should be reused and included in the shell.
- Older route exports such as `dynamic`, `revalidate`, and `fetchCache` are replaced by `"use cache"` and `cacheLife`.

```jsx
import { Suspense } from 'react';
import { cacheLife } from 'next/cache';
import { connection } from 'next/server';

async function ProductDetails({ id }) {
  'use cache';
  cacheLife('hours');

  const product = await db.product.findUnique({ where: { id } });
  return <ProductCard product={product} />;
}

async function RequestTimestamp() {
  await connection();
  return <time>{new Date().toISOString()}</time>;
}

export default function Page() {
  return (
    <>
      <Suspense fallback={<ProductSkeleton />}>
        <ProductDetails id="featured" />
      </Suspense>
      <Suspense fallback={<span>Preparing timestamp…</span>}>
        <RequestTimestamp />
      </Suspense>
    </>
  );
}
```

The exact cached-function argument types should stay serializable. Request APIs such as `cookies()` and `headers()` cannot be read directly inside a normal `"use cache"` scope; read them outside and pass only the necessary value when that value is safe to cache.

See [Cache Components](https://nextjs.org/docs/app/getting-started/partial-prerendering) and [`use cache`](https://nextjs.org/docs/app/api-reference/directives/use-cache).

### Cache Components not enabled

Without `cacheComponents`, the previous App Router model remains available. In current Next.js versions, `fetch` is not persistently cached by default; opt in explicitly:

```jsx
const response = await fetch('https://api.example.com/products', {
  cache: 'force-cache',
});
```

For time-based revalidation:

```jsx
const response = await fetch('https://api.example.com/products', {
  next: { revalidate: 3600 },
});
```

For request-time data:

```jsx
const response = await fetch('https://api.example.com/stock', {
  cache: 'no-store',
});
```

Route segment exports are still available in this model:

```jsx
export const dynamic = 'force-dynamic';
```

Use route-wide configuration sparingly. Per-operation caching makes mixed routes easier to reason about. The [previous caching model guide](https://nextjs.org/docs/app/guides/caching-without-cache-components) documents the exact behavior.

## Dynamic route segments

A dynamic pathname such as `app/products/[id]/page.jsx` does not automatically mean that every value must be rendered at request time. If a finite set is known ahead of time, return it from `generateStaticParams`:

```jsx
export async function generateStaticParams() {
  const products = await listProducts();

  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);

  return <ProductCard product={product} />;
}
```

During `next build`, Next.js calls `generateStaticParams` before rendering the corresponding pages. `params` in the page is asynchronous in current Next.js.

Decide what should happen for IDs not returned at build time. In the previous model, `dynamicParams = false` restricts the route to generated values:

```jsx
export const dynamicParams = false;
```

With Cache Components, dynamic-route rules differ: `generateStaticParams` must return at least one value so the route can be validated. Check the current [`generateStaticParams` reference](https://nextjs.org/docs/app/api-reference/functions/generate-static-params) before applying older empty-array patterns.

## Rendering is not persistence

Caching rendered output does not turn a local file or process variable into durable storage. A request-time route can still run on an ephemeral instance, and a prerendered route can still read from a durable database during revalidation.

Choose storage based on correctness:

- Database or durable key-value store for application state.
- Framework cache for reusable derived data or rendered output.
- `React.cache` for deduplicating work within one server render.
- Browser storage for device-local preferences that do not need server access.

These layers solve different problems and have different invalidation boundaries.

## Verify the strategy

Use evidence from the production environment:

1. Run `next build` and inspect whether each route is static or dynamic.
2. Start the build and make repeated requests.
3. Log data-source calls in a safe test environment.
4. Test after revalidation and after a new deployment.
5. Verify streamed fallbacks over a throttled connection.
6. Repeat on every Next.js upgrade.

Do not infer production freshness from development mode. Make caching intent explicit, and document whether the project uses Cache Components.
