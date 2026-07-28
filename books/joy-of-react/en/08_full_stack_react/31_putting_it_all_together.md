# Putting It All Together

Modern server rendering combines several independent ideas:

- **Server rendering** produces HTML outside the browser.
- **Streaming** sends the response in chunks.
- **Suspense** defines where a fallback can replace unfinished work.
- **Server Components** keep server-only modules and data access out of the client bundle.
- **Selective hydration** lets React prioritize interactive Client Components as code and streamed content become available.

Understanding the boundaries between these ideas prevents misleading claims such as “Suspense makes a query faster” or “Server Components do not use JavaScript.”

## One request, several stages

Consider a product page with a fast header and slow recommendations:

```tsx
import { Suspense } from 'react';

export default function ProductPage() {
  return (
    <>
      <ProductHeader />
      <Suspense fallback={<RecommendationSkeleton />}>
        <Recommendations />
      </Suspense>
    </>
  );
}
```

The server can:

1. Render the header and fallback.
2. Send that shell without closing the response.
3. Continue the recommendation query.
4. Render the finished boundary.
5. Stream the later chunk.

Meanwhile, the browser can paint the shell, download Client Component code, and hydrate interactive areas. The slow query overlaps work that would otherwise wait behind it.

## Server and Client Components

Server Components execute on the server and send a serialized representation of their output. Their implementation code is not included in the browser bundle.

Client Components still participate in the initial server-rendered result by default, but their JavaScript must reach the browser before they become interactive.

This produces an important optimization order:

1. Keep non-interactive data and formatting in Server Components when practical.
2. Make Client Component boundaries as narrow as the interaction requires.
3. Lazy-load heavy Client Components that are not immediately needed.
4. Stream slow server work behind meaningful Suspense boundaries.

Streaming reduces server-render blocking; lazy loading reduces or postpones client JavaScript. They target different sides of the request.

## Parallelize independent sections

Sibling boundaries allow independent work to complete independently:

```tsx
export default function Dashboard() {
  return (
    <main>
      <Suspense fallback={<SalesSkeleton />}>
        <Sales />
      </Suspense>
      <Suspense fallback={<InventorySkeleton />}>
        <Inventory />
      </Suspense>
    </main>
  );
}
```

If both sections should appear as one coherent view, use one boundary instead. The fastest technical reveal is not always the clearest visual experience.

Avoid accidentally serializing work inside a parent:

```tsx
// Sequential
const sales = await getSales();
const inventory = await getInventory();
```

Start independent operations together or let independent async components begin behind sibling boundaries.

## Include error recovery

Every slow boundary should have a failure plan:

```text
pending -> Suspense fallback
fulfilled -> real content
rejected -> error boundary
```

Reserve stable fallback space, provide a retry when retrying is safe, and log the original server error. Do not expose database or credential details to the client.

## Infrastructure is part of the feature

Streaming works only if the runtime, adapter, proxy, compression layer, and browser all preserve progressive delivery. Test a production deployment over a throttled connection.

Some crawlers or static consumers may wait for complete HTML. That does not prevent browsers from benefiting, but it means performance should be evaluated with the intended client.

The final goal is not the maximum number of boundaries. It is a deliberate critical path: useful structure arrives early, independent work overlaps, errors stay contained, and only necessary JavaScript hydrates.
