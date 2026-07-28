# Page Transitions

An App Router route is server-rendered by default, but moving between routes does not need to discard the entire document. Next.js combines server rendering with prefetching, streaming, and client-side transitions.

## What `Link` changes

A plain anchor to an internal route performs a full document navigation. The browser requests a new document and recreates the page.

`Link` keeps anchor semantics while allowing the hydrated router to update only the route segments that changed:

```tsx
import Link from 'next/link';

export default function PostList({
  posts,
}: {
  posts: Array<{ slug: string; title: string }>;
}) {
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/posts/${post.slug}`}>
            {post.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
```

On the initial request, Next.js sends HTML. On a hydrated client navigation, it requests the data and code needed for the destination, merges the new RSC payload into the tree, preserves shared layouts, and updates browser history.

The implementation is an optimization, not a different kind of URL. Direct visits, refreshes, Back and Forward, modifier-clicks, and “Open in New Tab” should continue to work.

## Prefetching

In production, Next.js automatically prefetches routes linked by `Link` when the link enters the viewport:

- A static route can be fully prefetched.
- A dynamic route may skip prefetching or prefetch only the shared layout and loading boundary.
- `prefetch={false}` disables automatic prefetching when a very large link list would waste resources.

Do not perform irreversible side effects during Server Component rendering. Rendering may happen during prefetch before the user actually chooses the route.

Prefetching is an optimization, not a correctness requirement. Every route must still work when the destination is not prefetched.

## Streaming slow destinations

A dynamic route can feel unresponsive if the browser waits for its server result without visible feedback. Add `loading.tsx` to the route segment:

```tsx
// src/app/posts/[slug]/loading.tsx
export default function LoadingPost() {
  return (
    <main aria-busy="true">
      <h1>Loading post…</h1>
      <p>Preparing the latest content.</p>
    </main>
  );
}
```

Next.js wraps the page in a Suspense boundary. The loading UI can be prefetched and shown immediately while the server streams the completed page. Shared layouts remain interactive, and another navigation can interrupt the pending one.

A useful fallback should preserve approximate layout, identify what is loading, and avoid pretending that data is already available.

## State and scroll behavior

Shared layouts remain mounted during client transitions, so state inside them can persist. The destination page is replaced. If state must survive because it represents the URL, encode it in path or search parameters; do not rely solely on an implementation cache.

Next.js normally scrolls to the top of a new page. `Link` accepts `scroll={false}` for cases where preserving scroll is intentional:

```tsx
<Link href="/results?page=2" scroll={false}>
  Next page
</Link>
```

Use that option carefully. After navigation, keyboard and assistive-technology users still need clear context, a meaningful heading, and sensible focus behavior.

## Choosing the correct control

Use:

- `Link` for declarative internal navigation.
- `<a>` for external destinations, downloads, and full-document transitions.
- A form or Server Function for a mutation.
- `useRouter` only when navigation depends on completed application logic.

A button styled like a link does not gain link semantics. A click handler that calls `router.push` also loses native anchor features unless a real link is present.

Client-side routing improves continuity, but it does not automatically create visual animation. If a product needs animated view transitions, design them separately and respect reduced-motion preferences.

The current behavior, including dynamic-route prefetching, is described in [Linking and Navigating](https://nextjs.org/docs/app/getting-started/linking-and-navigating).
