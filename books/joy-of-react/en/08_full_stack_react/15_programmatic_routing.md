# Programmatic Routing

Use `Link` when the destination can be expressed in the UI. Programmatic routing is for navigation that depends on completed logic, such as a successful save or an authentication decision.

## Navigating from a Client Component

The App Router’s `useRouter` Hook comes from `next/navigation` and can only run in a Client Component:

```tsx
'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function CreateProjectForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError(null);

    const response = await fetch('/api/projects', {
      method: 'POST',
      body: new FormData(event.currentTarget),
    });

    if (!response.ok) {
      setError('The project could not be created.');
      return;
    }

    const project = await response.json();
    router.replace(`/projects/${project.id}`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Project name
        <input name="name" required />
      </label>
      <button type="submit">Create project</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
```

Navigation occurs only after the server confirms success. `replace` avoids leaving the one-time creation form as a Back destination. Use `push` instead when the user should be able to return to the current route.

A production form should also prevent duplicate submission and display a pending state.

## Router operations

`useRouter()` provides:

- `push(href)`: navigate and add a history entry.
- `replace(href)`: navigate without adding a history entry.
- `back()` and `forward()`: move through browser history.
- `refresh()`: request a fresh server result for the current route and merge it without discarding unaffected client state.
- `prefetch(href)`: warm a route before an anticipated navigation.

Both `push` and `replace` accept `{ scroll: false }` when retaining the current scroll position is intentional.

Never pass an untrusted URL directly to `push` or `replace`. A `javascript:` URL can execute in the page context. Prefer known application paths; otherwise parse, validate, and allowlist the destination before navigation.

## Redirecting on the server

When the server already knows that another route is required, use `redirect` instead of rendering a Client Component only to navigate after hydration:

```tsx
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';

export default async function AccountPage() {
  const session = await getSession();

  if (!session) {
    redirect('/login?next=/account');
  }

  return <h1>Account for {session.user.displayName}</h1>;
}
```

This enforces the decision before protected UI is sent. Authorization must still be checked in every trusted data access and mutation; a redirect is not a substitute for server-side authorization.

The same `redirect` function can be used after a successful Server Function mutation. Use `permanentRedirect` only when the resource has permanently moved and caches or search engines should treat it that way.

## Reading the current location

The App Router separates location concerns:

- `usePathname()` reads the current pathname in a Client Component.
- `useSearchParams()` reads query parameters in a Client Component.
- Page `params` and `searchParams` props provide server access.

Do not import `useRouter` from `next/router` in an App Router component. That module belongs to the Pages Router.

See the current [`useRouter` reference](https://nextjs.org/docs/app/api-reference/functions/use-router) and [`redirect` reference](https://nextjs.org/docs/app/api-reference/functions/redirect).
