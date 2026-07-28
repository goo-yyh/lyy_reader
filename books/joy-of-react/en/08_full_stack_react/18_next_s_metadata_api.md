# Next.js Metadata API

Metadata gives a route a meaningful browser title, search description, canonical URL, and social sharing information. The App Router resolves metadata from the route tree and produces the corresponding document elements.

![A browser tab without a meaningful title](../../images/08_full_stack_react_18_01_screenshot_of_the_previous_exercise_showing_a_chrome_window_with_a_nameless_tab.png)

Use the Metadata API instead of manually writing a route’s `<head>`. It handles inheritance, deduplication, streaming, and file-based assets.

## Static metadata

A layout or page Server Component can export a typed `metadata` object:

```tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://notes.example.com'),
  title: {
    default: 'Field Notes',
    template: '%s | Field Notes',
  },
  description: 'Testable explanations of web concepts.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Field Notes',
    description: 'Testable explanations of web concepts.',
    images: ['/opengraph-image.png'],
  },
};
```

Place site-wide defaults in the root layout. A child page can export `title: 'Hydration'`, and the closest parent template produces `Hydration | Field Notes`.

A title template applies to child segments, not to a title declared in the same segment. It must include a `default`.

## Dynamic metadata

Use `generateMetadata` when metadata depends on route parameters or data:

![A profile page with a resource-specific browser title](../../images/08_full_stack_react_18_02_screenshot_of_the_social_network_showing_maria_s_profile_with_the_title_maria_jo.png)

```tsx
import type { Metadata } from 'next';
import { cache } from 'react';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';

type Props = {
  params: Promise<{ profileId: string }>;
};

const getProfile = cache(async (profileId: string) => {
  return db.profile.findUnique({
    where: { id: profileId },
    select: {
      id: true,
      displayName: true,
      biography: true,
    },
  });
});

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { profileId } = await params;
  const profile = await getProfile(profileId);

  if (!profile) {
    notFound();
  }

  return {
    title: profile.displayName,
    description: profile.biography,
    alternates: {
      canonical: `/profiles/${profile.id}`,
    },
  };
}

export default async function ProfilePage({ params }: Props) {
  const { profileId } = await params;
  const profile = await getProfile(profileId);

  if (!profile) {
    notFound();
  }

  return <h1>{profile.displayName}</h1>;
}
```

Current route parameters are Promises and must be awaited in both the page and `generateMetadata`.

The React `cache` wrapper deduplicates this non-`fetch` data read within the server rendering work. It is request memoization, not a persistent freshness policy. For `fetch`, Next.js automatically memoizes identical requests during the render; persistent caching still needs explicit cache options.

Use either `metadata` or `generateMetadata` in one route segment, never both.

## Inheritance and merging

Metadata resolves from the root layout down to the final page. Objects are **shallowly merged**. If a child defines `openGraph`, it replaces the parent’s whole `openGraph` object rather than merging each nested field.

When a child needs to preserve parent images, accept the `parent` resolving metadata parameter and explicitly include those values. Treat this as application logic, not automatic deep merging.

File-based metadata has higher priority than object or function metadata.

## File conventions

Place supported files inside a route segment to create metadata and public resources automatically:

- `favicon.ico`, `icon.png`, or generated `icon.tsx`
- `apple-icon.png`
- `opengraph-image.png` or generated `opengraph-image.tsx`
- `twitter-image.png`
- `robots.txt` or `robots.ts`
- `sitemap.xml` or `sitemap.ts`

A file deeper in the route tree applies to that subtree and takes precedence over a less specific one.

## Streaming and crawlers

For a dynamically rendered page, Next.js may stream metadata after the initial UI. HTML-limited crawlers receive blocking metadata so the tags are available in the document head. Prerendered routes resolve metadata during prerendering.

Avoid slow, unrelated work in `generateMetadata`. The function should derive accurate metadata from the same canonical resource used by the page.

## Metadata is not access control

Every returned title, description, URL, and image is public response data. Do not include private profile fields, internal IDs that should remain secret, or unsanitized user content.

Test the final HTML, canonical URLs, social images, not-found routes, and production host. `metadataBase` should match the public origin for that environment.

See the [Metadata and OG image guide](https://nextjs.org/docs/app/getting-started/metadata-and-og-images) and [`generateMetadata` reference](https://nextjs.org/docs/app/api-reference/functions/generate-metadata).
