# React Cache

A Server Component tree may need the same record in several places. A profile page and `generateMetadata`, for example, can both request one profile:

```tsx
export async function generateMetadata({ params }) {
  const { profileId } = await params;
  const profile = await getProfile(profileId);

  return {
    title: `${profile.name}'s profile`,
  };
}

export default async function ProfilePage({ params }) {
  const { profileId } = await params;
  const profile = await getProfile(profileId);

  return <Profile profile={profile} />;
}
```

Without deduplication, the database function may run twice during one server render. React's `cache` API creates a memoized function for Server Components:

```ts
// src/data/get-profile.ts
import { cache } from 'react';
import { db } from '@/data/db';

export const getProfile = cache(async (profileId: string) => {
  return db.profile.findUniqueOrThrow({
    where: { id: profileId },
  });
});
```

Both callers must import this exact `getProfile` function. For a given server request and argument, React returns the same result or pending Promise instead of repeating the work.

## The cache boundary

React invalidates memoized functions for each server request. `cache` is therefore useful for:

- Deduplicating database calls during one render.
- Sharing one consistent snapshot across Server Components.
- Starting work early and reading the same Promise later.

It is not a persistent application cache and does not reuse data across requests. It has no time-to-live or tag invalidation API.

`cache` is only supported for React Server Components. Client Components should use state-management or client data libraries appropriate to their lifetime.

## Define it once

Every call to `cache(fn)` creates an independent memoized function:

```ts
// Wrong: each component gets a separate cache.
const getProfileA = cache(loadProfile);
const getProfileB = cache(loadProfile);
```

Export one module-level function and reuse it:

```ts
// src/data/get-profile.ts
export const getProfile = cache(loadProfile);
```

Do not call `cache` inside a component. That would create another wrapper as the component renders and prevent sharing.

## Arguments form the key

React compares each argument with `Object.is`. Primitives are the safest keys:

```ts
await getProfile('profile-42');
await getProfile('profile-42'); // cache hit
```

Two separately created objects are different keys even when their contents match:

```ts
await getProfileByOptions({ id: 'profile-42' });
await getProfileByOptions({ id: 'profile-42' }); // different object
```

Prefer primitive arguments or pass the same object reference when identity is intentional.

Errors are cached too. If the function rejects for a key, another call with that key during the same request receives the same rejection. Place an appropriate error boundary around UI that reads fallible data.

## Preload without a second query

Because the pending Promise is cached, a parent can start work before a child needs the value:

```tsx
function preloadProfile(profileId: string) {
  void getProfile(profileId);
}

export default function ProfileRoute({ profileId }) {
  preloadProfile(profileId);

  return (
    <>
      <ProfileHeader profileId={profileId} />
      <ProfileActivity profileId={profileId} />
    </>
  );
}
```

Both children can later await `getProfile(profileId)`. Preloading changes when work begins; it does not change its request-scoped lifetime.

## Do not confuse cache layers

| API | Main purpose | Typical lifetime |
| --- | --- | --- |
| `React.cache` | Deduplicate Server Component work | One server request/render |
| Next.js `"use cache"` | Reuse function/component output | Framework-managed, possibly across requests |
| Next.js cached `fetch` or `unstable_cache` | Persistently cache data in the previous model | Configured revalidation lifetime |
| `useMemo` | Avoid a client computation across renders | One mounted component |

Use the narrowest layer that matches the correctness requirement. A request deduplication cache must not be described as durable or globally fresh.

See the official [`cache` reference](https://react.dev/reference/react/cache) for the current constraints.
