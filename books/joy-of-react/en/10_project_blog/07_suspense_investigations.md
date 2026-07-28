# Deciding Where Suspense Helps

Suspense is a coordination mechanism: React can render a fallback while a subtree waits, stream completed regions independently, and hydrate interactive regions selectively. It is valuable when the boundary corresponds to meaningful work and a stable piece of UI.

It is not automatically an improvement. Loading and parsing a small local MDX file may finish in a few milliseconds. A fallback that appears only briefly can add visual churn without reducing the time to useful content.

## Route-level loading

In the App Router, a `loading.tsx` file creates a Suspense boundary around the page:

```tsx
// src/app/[postSlug]/loading.tsx
export default function LoadingPost() {
  return (
    <article aria-busy="true" aria-label="Loading article">
      <div className="title-skeleton" />
      <div className="paragraph-skeleton" />
      <div className="paragraph-skeleton" />
    </article>
  );
}
```

This has two independent effects:

1. the route can stream the page after sending the fallback;
2. a dynamic route can partially prefetch the shared layout and fallback, allowing navigation to show immediate feedback.

The current behavior is documented in [loading.js](https://nextjs.org/docs/app/api-reference/file-conventions/loading). Because a streamed response has already sent its headers, a later `notFound()` is represented by noindex metadata but the HTTP status remains `200`. When a true `404` status matters, establish that the slug exists before streaming begins.

## Prefer the smallest meaningful boundary

If the article shell and frontmatter are fast but a related-posts query is slow, keep the article visible and suspend only the independent region:

```tsx
import { Suspense } from 'react';

export default async function PostPage({ params }) {
  const { postSlug } = await params;
  const post = await loadBlogPost(postSlug);

  return (
    <>
      <Article post={post} />
      <Suspense fallback={<RelatedPostsSkeleton />}>
        <RelatedPosts currentSlug={postSlug} />
      </Suspense>
    </>
  );
}
```

This placement preserves already available content, avoids replacing the whole page with a spinner, and lets independent work stream later.

## Do not add artificial delay

A minimum display timer makes a fallback less flickery, but it also makes every fast navigation slower. If transitions are too brief to justify a loading state, remove or visually soften that state. For a global pending indicator, a short CSS reveal delay can keep it invisible on fast transitions without delaying the navigation itself.

The same distinction applies to skeletons:

- use a skeleton when the final geometry is predictable;
- use a compact progress hint when geometry is unknown;
- keep the current page visible when no immediate replacement is more informative;
- never make assistive technology repeatedly announce a transient state.

## Prerendering may remove the wait

Local article slugs are known at build time. `generateStaticParams` can prerender them:

```tsx
export async function generateStaticParams() {
  const posts = await getBlogPostList();

  return posts.map((post) => ({
    postSlug: post.slug,
  }));
}
```

For this project, prerendering often provides more value than a route-level skeleton: the MDX compilation work moves to the build, static routes can be fully prefetched, and an article does not need a request-time server render. Suspense remains useful for genuinely request-time or independently slow regions.

## Measure the production path

Development mode changes compilation, caching, and prefetch behavior, so it is not a reliable performance benchmark. Test a production build and record:

- click-to-visual-response time;
- click-to-article-heading time;
- whether the route was prefetched before the click;
- transferred bytes and cache status;
- server timing for content discovery, parsing, and MDX compilation;
- behavior on both fast and throttled networks.

Compare three configurations: prerendered without route loading, dynamic without route loading, and dynamic with a meaningful `loading.tsx`. Keep the configuration that improves the observed user experience, not the one that uses the most framework features.
