# Navigation Performance

Navigation speed is determined by more than server execution time. A client transition can include route discovery, prefetch policy, network latency, Server Component rendering, payload transfer, JavaScript loading, and hydration of interactive islands.

Start by identifying whether the destination is static or dynamic. The current Next.js [Link documentation](https://nextjs.org/docs/app/api-reference/components/link) defines different default prefetch behavior:

- a static route is fully prefetched when its link enters the viewport;
- a dynamic route is skipped or partially prefetched to its nearest `loading.tsx` boundary;
- `prefetch={true}` requests the full route for either kind;
- `prefetch={false}` disables both viewport and hover prefetching;
- prefetching runs in production, not development.

## Make known articles static

When all posts are local files, the complete slug list is available during the build:

```tsx
// src/app/[postSlug]/page.tsx
export async function generateStaticParams() {
  const posts = await getBlogPostList();

  return posts.map(({ slug }) => ({
    postSlug: slug,
  }));
}
```

The ordinary link is then usually sufficient:

```tsx
import Link from 'next/link';

export default function BlogSummaryCard({ slug, title }) {
  return <Link href={`/${slug}`}>{title}</Link>;
}
```

Do not add `prefetch={true}` reflexively. On a static route it usually duplicates the default intent. On a dynamic route it can improve click latency, but it also spends server, network, and client-cache resources on destinations the reader may never open.

## Choose a policy for large lists

For a short homepage, automatic viewport prefetch is generally reasonable. An archive with hundreds of links may need a more selective policy. Hover or focus activation is one option:

```tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function IntentPrefetchLink({ href, children }) {
  const [active, setActive] = useState(false);

  return (
    <Link
      href={href}
      prefetch={active ? null : false}
      onMouseEnter={() => setActive(true)}
      onFocus={() => setActive(true)}
    >
      {children}
    </Link>
  );
}
```

Including focus preserves the intent signal for keyboard users. On touch devices there is no hover, so this policy intentionally trades some navigation speed for lower background work.

## Dynamic routes need visible feedback

If an article must render at request time, add a meaningful `loading.tsx` so Next.js can partially prefetch the route and show feedback immediately. Alternatively, use `useLinkStatus` for a subtle pending indicator attached to the link. Keep the current page interactive during the transition and avoid blocking the whole interface.

The Next.js guide to [Linking and Navigating](https://nextjs.org/docs/app/getting-started/linking-and-navigating) describes the current relationship among prerendering, partial prefetching, streaming, and client transitions.

## Diagnose before changing the policy

Use a production build and inspect the network panel:

1. Was a route payload requested before the click?
2. Is the route classified as static or dynamic in build output and developer tools?
3. Is latency in server response, payload transfer, JavaScript evaluation, or hydration?
4. Does the destination import a large interactive component eagerly?
5. Is the result different on a repeat visit with a warm cache?

If the server is slow, profile content loading and MDX compilation. If the payload is large, reduce client boundaries and lazy-load noncritical widgets. If hydration is late, inspect the client bundle. If the route was never prefetched, fix the rendering or link policy. A provider-specific “cold start” is only one possible cause and should not be assumed without timing evidence.
