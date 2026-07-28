# Understanding Suspense

A Suspense boundary coordinates rendering when a descendant reads a resource that is not ready:

```jsx
<Suspense fallback={<Loading />}>
  <Content />
</Suspense>
```

When `Content` suspends, React renders `Loading`. When the resource settles, React retries the suspended work. A fulfilled resource reveals the content; a rejected resource proceeds to the nearest error boundary.

## What can suspend?

Current React supports several integration points:

- An async Server Component rendered by a supporting framework.
- A cached Promise read with `use(promise)`.
- A code-split component created with `lazy`.
- A framework or library data source that implements Suspense semantics.

Suspense does not observe arbitrary asynchronous code. This component will not trigger a parent Suspense fallback:

```jsx
function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch('/api/profile')
      .then((response) => response.json())
      .then(setProfile);
  }, []);

  return profile ? <ProfileCard profile={profile} /> : <Spinner />;
}
```

The effect begins after render, so the component must manage that loading state itself or use a compatible data library.

## Reading a Promise with `use`

React 19's `use` API reads a Promise during render. A framework can create the Promise on the server and pass it to a Client Component:

```tsx
// app/page.tsx — Server Component
import { Suspense } from 'react';
import Message from './message';

export default function Page() {
  const messagePromise = loadMessage();

  return (
    <Suspense fallback={<p>Loading message…</p>}>
      <Message messagePromise={messagePromise} />
    </Suspense>
  );
}
```

```tsx
// app/message.tsx — Client Component
'use client';

import { use } from 'react';

export default function Message({ messagePromise }) {
  const message = use(messagePromise);
  return <p>{message}</p>;
}
```

The resolved value passed from server to client must be serializable.

The Promise must be cached or otherwise stable so the same instance is reused across retries. Creating a new Promise during every Client Component render can cause an endless suspend-and-retry cycle. Prefer a framework-provided data source, a library cache, or a Promise created by a Server Component.

`use` cannot read a Promise inside `try`/`catch`. Handle a rejection with an error boundary.

## Server Components

An async Server Component provides a direct integration:

```tsx
async function AccountSummary({ accountId }) {
  const account = await getAccount(accountId);
  return <Summary account={account} />;
}

export default function Page() {
  return (
    <Suspense fallback={<SummarySkeleton />}>
      <AccountSummary accountId="account-42" />
    </Suspense>
  );
}
```

The framework renders the fallback while the component's Promise is pending, then streams or inserts the finished output according to the rendering environment.

## Code loading

`lazy` turns a dynamic module import into a Suspense-compatible component:

```jsx
import { lazy, Suspense } from 'react';

const MarkdownPreview = lazy(
  () => import('./markdown-preview.js')
);

function Editor() {
  return (
    <Suspense fallback={<PreviewSkeleton />}>
      <MarkdownPreview />
    </Suspense>
  );
}
```

Here the resource is JavaScript code rather than application data. The same boundary mechanism coordinates both.

## Boundary behavior

A boundary covers every descendant until a nested boundary takes ownership:

```jsx
<Suspense fallback={<PageSkeleton />}>
  <Header />
  <Suspense fallback={<ChartSkeleton />}>
    <Chart />
  </Suspense>
</Suspense>
```

The outer boundary controls the initial page group. The inner boundary allows the chart to wait independently once the outer content can appear.

If content was already visible and suspends again, React may preserve it during updates initiated with a Transition rather than immediately replacing it with a fallback. Framework navigation APIs use these mechanisms to avoid hiding useful layouts.

## Waiting and failure are different

Pair Suspense with an error boundary:

```jsx
<ErrorBoundary fallback={<LoadError />}>
  <Suspense fallback={<Loading />}>
    <Report />
  </Suspense>
</ErrorBoundary>
```

- Pending resource: `Loading`.
- Fulfilled resource: `Report`.
- Rejected resource: `LoadError`.

This separation keeps loading, success, and failure states explicit. It also lets retry behavior live with the error boundary rather than inside every data component.

See the React references for [`Suspense`](https://react.dev/reference/react/Suspense) and [`use`](https://react.dev/reference/react/use).
