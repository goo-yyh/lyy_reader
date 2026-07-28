# More To Discover

This module introduced `useId`, `useRef`, `useEffect`, memoization Hooks, and custom Hooks. The remaining official APIs are easier to learn by the problem they solve than as one list to memorize.

## Choose a Hook by responsibility

- `useContext` reads data from the closest matching provider.
- `useReducer` centralizes transitions when state has several related cases.
- `useTransition` and `useDeferredValue` mark non-urgent rendering work so urgent input can remain responsive.
- `useActionState` and `useOptimistic` coordinate asynchronous mutations and temporary feedback.
- `useSyncExternalStore` subscribes safely to a store owned outside React.
- `useEffectEvent` separates non-reactive event logic from an Effect while still reading the latest props and state.
- `useInsertionEffect` exists primarily for CSS-in-JS library authors that must insert styles before layout Effects.

Start from the requirement. Adding a Hook without a corresponding lifecycle, state, subscription, or scheduling problem usually makes the component harder to reason about.

## Custom Hooks share logic, not state

A custom Hook packages a React-aware process behind a focused interface. Two components calling the same custom Hook normally get separate state and Effects; the Hook reuses implementation logic, not one shared instance. Shared data still needs an external store, a common provider, or a common owner.

A strong custom Hook:

- has a name beginning with `use`;
- calls Hooks unconditionally at its top level;
- accepts the values that control its behavior;
- returns the smallest useful contract;
- owns setup and cleanup symmetrically;
- documents browser, server-rendering, and concurrency assumptions.

## Build or adopt

Small, product-specific behavior is often clearer as a local Hook. Cross-cutting infrastructure such as data caching, complex gesture recognition, or external-store synchronization may justify a mature library or framework primitive.

Before adding a Hook library, check:

1. whether the platform or React already supplies the primitive;
2. whether the package is actively maintained and compatible with the installed React version;
3. whether it handles cleanup, Strict Mode, server rendering, and hydration;
4. whether its bundle and dependency cost matches the benefit;
5. whether the application can test the behavior at its public boundary.

Implementing a small version can be a useful learning exercise, but production code should be chosen on correctness and maintenance—not on whether it was written locally or installed.
