# About React 19

React 19 became stable in December 2024. It preserves React's core component, prop, state, event, and declarative-rendering model while adding APIs for asynchronous mutations and several ergonomic improvements.

## Actions and form mutations

An **Action** is a function run in a Transition to perform an asynchronous mutation. React coordinates the pending state with the resulting UI update. React DOM also lets a `<form>` receive a function through `action` or `formAction`.

The related APIs divide common responsibilities:

- `useActionState` stores the latest Action result and exposes its pending state.
- `useFormStatus` lets a descendant submit control read the status of its parent form.
- `useOptimistic` shows a temporary result while a mutation is in flight and reconciles it with the authoritative value afterward.

Actions organize submission and mutation work; they do not replace all input state. Use a controlled input when the interface must react to every edit, validate while typing, format a value, or coordinate several fields on the client. An uncontrolled field submitted as `FormData` can be simpler when only the final value matters.

## Reading resources with `use`

The `use` API can read a Context value and, within a Suspense-compatible architecture, read a Promise. Unlike Hooks, `use` may be called conditionally during render, but it still must be called from a component or Hook. Client components should not create a fresh uncached Promise during render; obtain it from a framework or library that coordinates caching and Suspense.

## Component API improvements

React 19 also changes several component-level patterns:

- Function components can receive `ref` as a prop, so new code does not always need `forwardRef`.
- A Context object can render directly as its provider: `<ThemeContext value={theme}>`.
- Callback refs may return cleanup functions.
- `useDeferredValue` accepts an initial value.
- React DOM supports document metadata, resource preloading, improved hydration diagnostics, and fuller Custom Element interoperability.

These features simplify particular boundaries, but they do not change the rules that component rendering must stay pure and state updates must be treated immutably.

## Server Components and frameworks

Server Components execute outside the browser and can send a rendered component payload without shipping their implementation code to the client. Their transport and bundler integration are supplied by a framework; they are not enabled by calling a React DOM API in an ordinary client-only application. Framework release schedules and routing or caching conventions change independently from React, so code should follow the documentation for the installed framework version.

For migration work, review the official [React 19 release notes](https://react.dev/blog/2024/12/05/react-19) and [upgrade guide](https://react.dev/blog/2024/04/25/react-19-upgrade-guide), then test hydration, forms, refs, and third-party libraries before shipping.
