# Rendering and Caching Strategies

“Server rendering” describes where React creates HTML. It does not say **when** the work happens or **how long** its result is reused. Those are separate decisions.

## Prerendering

A prerendered route is rendered before an individual request, commonly during a production build. Its HTML can be stored and served from a cache or CDN.

Prerendering is a strong default when the same content is valid for many users:

- Documentation and marketing pages.
- Product pages whose data changes infrequently.
- Blog posts and public profiles.

The main trade-off is freshness. A deployment or revalidation must produce a newer result when the underlying data changes.

## Dynamic rendering

A dynamically rendered route is rendered in response to a request. It is appropriate when output depends on information that only exists at request time:

- Authentication or authorization.
- Request cookies or headers.
- Data that must be fresh for every request.
- A route that cannot enumerate its parameters ahead of time.

In the Next.js App Router, reading a request API such as `cookies()` makes this dependency explicit:

```tsx
import { cookies } from 'next/headers';

export default async function AccountPage() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get('session-id')?.value;
  const account = await getAccount(sessionId);

  return <h1>Welcome, {account.name}</h1>;
}
```

Dynamic rendering is not the same as client rendering. The server can still send complete HTML and an RSC payload; the difference is that it computes them for the request.

## Revalidation

Many routes need content that is cacheable but not permanent. Revalidation lets a framework reuse earlier work and replace or invalidate it after a time interval or an application event.

Next.js extends `fetch` with explicit data-cache controls:

```tsx
export default async function ProductPage() {
  const response = await fetch('https://example.com/api/product/42', {
    next: { revalidate: 3600, tags: ['product-42'] },
  });
  const product = await response.json();

  return <h1>{product.name}</h1>;
}
```

The request can be reused for up to an hour and invalidated by its tag when a mutation knows the product changed. A specific host may implement the cache locally or as a shared service, so verify behavior in the deployment environment.

Do not rely on the old blanket statement that every server `fetch` is cached by default. In the current App Router, caching is an explicit property of the request or framework configuration. `cache: 'no-store'` requests fresh data, while `cache: 'force-cache'` opts into persistent caching.

## Streaming

Streaming changes delivery order, not data freshness. React can send a completed shell while slower subtrees remain behind Suspense boundaries. This is useful for both prerendered and dynamically rendered routes:

```tsx
import { Suspense } from 'react';

export default function DashboardPage() {
  return (
    <main>
      <h1>Dashboard</h1>
      <Suspense fallback={<p>Loading activity…</p>}>
        <RecentActivity />
      </Suspense>
    </main>
  );
}
```

A meaningful fallback lets users understand that navigation succeeded while the server completes the slow section.

## Cache Components in Next.js 16

Next.js 16 also provides an **opt-in** Cache Components model through `cacheComponents: true`. In that model, runtime data is placed behind Suspense boundaries and reusable work can be marked with the `use cache` directive.

This is not merely a new name for the default caching model. Enabling it changes route analysis and the way dynamic work participates in prerendering. Keep one mental model per project and follow the [Cache Components documentation](https://nextjs.org/docs/app/getting-started/cache-components) when the option is enabled.

## A practical decision sequence

For each route, ask:

1. Can all users share the same output?
2. How stale may that output become?
3. Which values exist only for the current request?
4. Which slow subtrees can stream independently?
5. Where is each cache stored, and how is it invalidated?

A page can combine strategies. Its shared layout may be prerendered, product data may be revalidated, account controls may render per request, and a slow recommendation panel may stream later.

See the current [Next.js caching guide](https://nextjs.org/docs/app/guides/caching-without-cache-components) for the default model.
