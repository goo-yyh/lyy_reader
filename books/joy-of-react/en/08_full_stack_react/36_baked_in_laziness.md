# Encapsulating Lazy Loading

If every caller must remember a special dynamic import, the optimization is easy to lose:

```js
const Chart = dynamic(() => import('@/components/chart'));
```

A thin wrapper can own the import strategy, fallback, error behavior, and public props. Callers then use a normal import.

## Create a facade

```tsx
// src/components/chart/index.tsx
'use client';

import dynamic from 'next/dynamic';
import ChartSkeleton from './chart-skeleton';

const LazyChartImplementation = dynamic(
  () => import('./chart-implementation'),
  {
    loading: () => <ChartSkeleton />,
  }
);

export default function Chart(props) {
  return <LazyChartImplementation {...props} />;
}
```

Consumers see a stable API:

```tsx
import Chart from '@/components/chart';

export default function SalesPanel({ data }) {
  return <Chart data={data} aria-label="Monthly sales" />;
}
```

This is a **facade**: a small public surface in front of a more complicated implementation. It provides several benefits:

- One place to configure code splitting and loading UI.
- One public prop contract.
- One place to adapt or replace the underlying package.
- Consistent accessibility and styling defaults.
- Simpler imports at call sites.

## Preserve intentional loading

“Always lazy” is not automatically correct. If the chart is the main above-the-fold content on every route, the extra chunk may delay the most important UI.

Offer explicit variants when usage differs:

```tsx
export { default as Chart } from './chart-implementation';
export { default as LazyChart } from './lazy-chart';
```

Or keep the wrapper lazy only when the component is conditionally rendered. The facade should encode a product decision, not hide a performance assumption that has never been measured.

## Keep the boundary narrow

Do not place unrelated logic in the wrapper. A useful facade can:

- Translate stable application props to third-party props.
- Normalize fallback and failure UI.
- Forward refs when the public contract requires one.
- Import associated styles in one place.

It should not silently change data semantics or swallow errors. Document which props are forwarded and which are application-specific.

## Handle named exports and failures

A named implementation can be selected inside the loader:

```tsx
const LazyEditor = dynamic(
  () => import('editor-package').then((module) => module.Editor),
  {
    loading: () => <EditorSkeleton />,
  }
);
```

Place an error boundary around the facade at a level that can offer a useful retry or alternative. A loading component cannot handle a rejected chunk.

Finally, inspect the bundle after introducing the wrapper. A static import of the same heavy implementation elsewhere can pull it back into an earlier chunk and defeat the intended split.
