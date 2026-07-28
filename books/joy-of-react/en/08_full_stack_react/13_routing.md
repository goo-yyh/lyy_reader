# Routing

Routing maps a URL to application behavior. A good route can be opened directly, bookmarked, shared, refreshed, and revisited with the browser’s Back and Forward controls.

The App Router derives this mapping from the file system. Each folder inside `app` represents a URL segment, while special files define what happens at that segment.

## Pages and layouts

Consider this route tree:

```text
src/app/
├── layout.tsx
├── page.tsx
├── about/
│   └── page.tsx
└── dashboard/
    ├── layout.tsx
    ├── loading.tsx
    ├── page.tsx
    └── settings/
        └── page.tsx
```

It creates these pages:

- `src/app/page.tsx` → `/`
- `src/app/about/page.tsx` → `/about`
- `src/app/dashboard/page.tsx` → `/dashboard`
- `src/app/dashboard/settings/page.tsx` → `/dashboard/settings`

The root layout wraps every page. The dashboard layout additionally wraps both dashboard pages. On client navigation, shared layouts remain mounted and preserve their client state.

A folder alone does not create a public route. Colocated components, data functions, tests, and styles remain private unless the segment contains `page.tsx` or `route.ts`.

## Links are the default navigation control

Use `Link` for navigation to another location in the same Next.js application:

```tsx
import Link from 'next/link';

export default function Navigation() {
  return (
    <nav aria-label="Primary">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/dashboard">Dashboard</Link>
    </nav>
  );
}
```

`Link` renders an anchor, preserving native behaviors such as opening in a new tab, copying the address, and following the link before JavaScript hydrates. Once hydrated, Next.js can prefetch and perform a client-side transition.

Use a normal `<a>` for an external site, a file download, or another destination that should leave the application. Use a `<button>` for an action that does not change location.

## Route-specific UI

Special files keep route behavior near the route:

- `loading.tsx` gives a segment an immediate Suspense fallback.
- `error.tsx` catches uncaught rendering errors below that segment.
- `not-found.tsx` presents the result of `notFound()` or an unmatched resource.
- `template.tsx` resembles a layout but creates a new instance on navigation.

Choose a layout when shared UI and client state should persist. Choose a template only when remounting descendants is intentional.

## Organizing without changing URLs

Parenthesized route groups organize routes without adding a URL segment. For example, both `app/(marketing)/about/page.tsx` and `app/about/page.tsx` map to `/about`; only one may exist at a time.

Folders beginning with an underscore are private implementation folders and are excluded from routing. These tools let the route tree describe ownership without forcing every organizational detail into the URL.

## Route design principles

Prefer routes that:

- Use stable resource identifiers or readable slugs.
- Keep navigation state in the URL when it should survive refresh or sharing.
- Return a real not-found state for missing resources.
- Enforce authorization on the server, not only by hiding links.
- Avoid encoding secrets or sensitive values in the URL.

Search parameters are appropriate for optional view state such as sorting and filters. Path segments are better for the identity or hierarchy of a resource.

The full set of conventions is documented in [Next.js project structure](https://nextjs.org/docs/app/getting-started/project-structure).
