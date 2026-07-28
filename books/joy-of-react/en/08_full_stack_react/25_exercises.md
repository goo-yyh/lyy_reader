# Exercises

These exercises replace a local-file “hit counter” with production-safe behavior. A deployed application's source filesystem may be read-only, temporary, or isolated per instance. Correctness therefore requires durable storage and atomic updates.

## Exercise 1: Build an atomic counter

Create a counter page with:

- A Server Component that reads the current count.
- A Server Action that increments the count.
- A durable database or key-value service.
- An atomic increment operation, not a read-modify-write sequence in application memory.
- Validation and an accessible pending state.
- Fresh UI after a successful mutation.

Do not increment during render. React and Next.js may render, retry, prefetch, or revalidate work more than once. A render must remain free of writes.

Start from this interface:

```ts
// src/data/counter.ts
export async function readCount(): Promise<number> {
  throw new Error('Not implemented');
}

export async function incrementCount(): Promise<number> {
  throw new Error('Not implemented');
}
```

The storage implementation should make `incrementCount` atomic. For SQL, that usually means one statement similar to:

```sql
UPDATE counters
SET value = value + 1
WHERE name = 'visits'
RETURNING value;
```

### Acceptance criteria

- Two simultaneous increments cannot overwrite each other.
- Refreshing or prerendering the page does not increment the value.
- A failed write produces an error state and does not claim success.
- The application still works after restarting the server.
- The production build passes.

## Solution

The exact database client varies, but the component boundary can remain stable:

```tsx
// src/app/counter/actions.ts
'use server';

import { revalidatePath } from 'next/cache';
import { incrementCount } from '@/data/counter';

export async function incrementCounter() {
  await incrementCount();
  revalidatePath('/counter');
}
```

```tsx
// src/app/counter/increment-button.tsx
'use client';

import { useFormStatus } from 'react-dom';

export default function IncrementButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Incrementing…' : 'Increment'}
    </button>
  );
}
```

```tsx
// src/app/counter/page.tsx
import { readCount } from '@/data/counter';
import { incrementCounter } from './actions';
import IncrementButton from './increment-button';

export default async function CounterPage() {
  const count = await readCount();

  return (
    <main>
      <h1>Counter</h1>
      <p aria-live="polite">Current value: {count}</p>

      <form action={incrementCounter}>
        <IncrementButton />
      </form>
    </main>
  );
}
```

`revalidatePath` invalidates framework output; it does not replace the database transaction. The storage layer remains responsible for atomicity and durability.

If the project has Cache Components enabled, prefer cache tags close to the cached read:

```ts
// src/data/counter.ts
import { cacheTag, updateTag } from 'next/cache';

export async function readCount() {
  'use cache';
  cacheTag('counter');
  return db.counter.read('visits');
}

export async function incrementCount() {
  const value = await db.counter.increment('visits');
  updateTag('counter');
  return value;
}
```

Use APIs supported by the installed Next.js version. The older caching model uses `revalidatePath` or `revalidateTag`; Cache Components also provides `updateTag` for read-your-own-writes behavior.

## Exercise 2: Define “page view”

An automatic hit counter is not merely a storage exercise. Decide which events count:

- A direct document request?
- A client-side navigation?
- A prefetched route?
- A browser refresh?
- A bot or health check?
- Repeated requests from the same session?

Write a one-paragraph measurement contract, then design the event pipeline. A common shape is:

```text
browser event -> authenticated or rate-limited endpoint -> durable event store
              -> aggregation job -> cached report
```

### Acceptance criteria

- The event has an idempotency key so retries do not double-count.
- The endpoint validates origin, payload, and rate limits.
- Raw events and aggregated totals have a retention policy.
- Analytics failure does not break the primary page.
- The privacy implications are documented.

This separation matters: an application counter is a transaction, while page-view analytics is an event-processing problem.

## Exercise 3: Prove the deployment assumptions

Run the production application with at least two server processes that share the same durable store:

1. Start both processes on different ports.
2. Send increments to both.
3. Restart one process.
4. Confirm that the total remains correct.
5. Temporarily make the database unavailable and verify the error behavior.

This test exposes designs that accidentally depend on one process's memory or filesystem.
