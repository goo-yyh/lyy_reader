# Suspense

Suspense lets a React tree declare what to display while a descendant is not ready:

```jsx
import { Suspense } from 'react';

export default function Dashboard() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}
```

The boundary has two states:

- While a compatible descendant suspends, React renders `fallback`.
- When the required work is ready, React reveals the real subtree.

Suspense does not start a network request and does not automatically observe every Promise. It coordinates work from Suspense-enabled sources, including:

- Framework data fetching in Server Components.
- A cached Promise read with React's `use` API.
- Component code loaded with `lazy`.
- A library that explicitly integrates with Suspense.

A `fetch` started in `useEffect` is invisible to Suspense. It needs its own loading state unless a library exposes that request through a supported Suspense integration.

## Boundaries are product decisions

Boundary placement determines the reveal sequence:

```jsx
<Suspense fallback={<PageSkeleton />}>
  <Hero />
  <Recommendations />
</Suspense>
```

This keeps both sections together, but a slow recommendations query delays the hero.

```jsx
<>
  <Suspense fallback={<HeroSkeleton />}>
    <Hero />
  </Suspense>
  <Suspense fallback={<RecommendationsSkeleton />}>
    <Recommendations />
  </Suspense>
</>
```

This reveals sections independently. It may feel faster, but too many small boundaries can create visual churn. Group content that should appear together, and split genuinely independent sections.

Fallbacks should:

- Reserve approximately the final layout's dimensions.
- Explain progress when a skeleton is not self-evident.
- Avoid trapping keyboard focus.
- Avoid replacing already useful shared navigation.

Suspense handles waiting, not failures. A rejected Promise is handled by the nearest error boundary. Robust asynchronous UI normally needs both.

The official [`Suspense` reference](https://react.dev/reference/react/Suspense) documents supported data sources and reveal behavior.
