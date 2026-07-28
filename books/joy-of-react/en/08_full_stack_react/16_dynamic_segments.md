# Dynamic Segments

A dynamic segment lets one route structure render many resources. Instead of creating a separate file for every profile, a bracketed folder captures part of the URL as data.

For `/profiles/ada`, use this route:

![A profileId dynamic segment directory](../../images/08_full_stack_react_16_01_profile_id_directory.png)

```text
src/app/
└── profiles/
    └── [profileId]/
        └── page.tsx
```

The name inside brackets becomes the parameter key.

## Awaiting route parameters

In current Next.js App Router page APIs, both `params` and `searchParams` are Promises:

```tsx
import { notFound } from 'next/navigation';
import { getProfile } from '@/lib/profiles';

type Props = {
  params: Promise<{ profileId: string }>;
  searchParams: Promise<{
    campaign?: string | string[];
  }>;
};

export default async function ProfilePage({
  params,
  searchParams,
}: Props) {
  const { profileId } = await params;
  const query = await searchParams;

  if (!/^[a-z0-9-]+$/i.test(profileId)) {
    notFound();
  }

  const profile = await getProfile(profileId);

  if (!profile) {
    notFound();
  }

  const campaign = Array.isArray(query.campaign)
    ? query.campaign[0]
    : query.campaign;

  return (
    <main>
      <h1>{profile.displayName}</h1>
      {campaign && <p>Campaign: {campaign}</p>}
    </main>
  );
}
```

Visiting `/profiles/ada?campaign=summer` gives:

- `profileId`: `"ada"`
- `campaign`: `"summer"`

Path parameters identify route segments. Search parameters represent optional query data and can appear more than once, which is why a value may be a string or an array.

Next.js 15 temporarily allowed some synchronous access for migration. Current code should await these APIs; do not use the transitional behavior as a design pattern.

## Multiple dynamic segments

Dynamic folders can be nested:

![Two dynamic segments for profile and mood](../../images/08_full_stack_react_16_02_directory_with_mood.png)

```text
src/app/profiles/[profileId]/[mood]/page.tsx
```

For `/profiles/ada/focused`, the type is:

```ts
type Params = Promise<{
  profileId: string;
  mood: string;
}>;
```

Use stable, URL-safe identifiers. If a display name can change, a permanent ID or immutable slug usually makes a better route key.

## Catch-all segments

Bracket variants control how many path segments are captured:

- `[slug]` captures exactly one segment as a string.
- `[...slug]` captures one or more segments as a string array.
- `[[...slug]]` captures zero or more segments; the value is `undefined` when no segment exists.

For example, `app/docs/[...parts]/page.tsx` maps `/docs/react/rendering` to `{ parts: ['react', 'rendering'] }`.

Catch-all routes are useful for hierarchical documentation, but a deeply permissive route still needs validation and a clear not-found result.

## Prerendering known values

`generateStaticParams` enumerates values that can be prerendered:

```tsx
export async function generateStaticParams() {
  const profiles = await listPublicProfiles();

  return profiles.map((profile) => ({
    profileId: profile.id,
  }));
}
```

The returned objects use the same key names as the dynamic folders. The page still awaits `params`.

With the optional Next.js 16 Cache Components model enabled, runtime parameters that were not supplied by `generateStaticParams` belong to request-time work and must be handled with the appropriate Suspense boundary. Without that option, follow the default rendering and caching model for the project.

## Reading parameters in a Client Component

Use `useParams` when client interaction genuinely needs the current dynamic values:

```tsx
'use client';

import { useParams } from 'next/navigation';

export default function ProfileControls() {
  const { profileId } = useParams<{ profileId: string }>();

  return <button type="button">Follow {profileId}</button>;
}
```

Prefer the page’s server `params` prop for data fetching. This avoids waiting for hydration and keeps trusted data access off the client.

## Treat parameters as untrusted input

Route parameters come from the URL. Validate their syntax, authorize access to the referenced resource, use parameterized database queries, and return `notFound()` for absent public resources. A valid identifier is not proof that the current user may read it.

The current Promise-based API and catch-all behavior are documented in [Dynamic Segments](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes).
