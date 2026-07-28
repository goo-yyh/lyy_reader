# React Compiler

Manual memoization with `React.memo`, `useMemo`, and `useCallback` can reduce unnecessary work, but it adds code and is easy to apply at the wrong boundary. React Compiler automates many of these optimizations.

## What it does

React Compiler is a build-time optimizer for React components and Hooks. It analyzes data flow and mutability, then adds fine-grained caching where it can safely reuse values or rendered output. It can:

- skip cascading child work when relevant inputs are unchanged;
- reuse expensive calculation results inside components and custom Hooks;
- preserve values and function references when doing so avoids work.

This is more precise than literally inserting `React.memo`, `useMemo`, or `useCallback` around everything. The compiler generates its own cache checks and can memoize conditional code that would be awkward to optimize manually.

The compiler does **not** make impure components pure. Components and Hooks must still follow the Rules of React: rendering should be idempotent, props and state must not be mutated, and side effects belong outside render. Compiler-powered lint rules help find violations that could prevent safe optimization.

## Current status

React Compiler 1.0 became stable on October 7, 2025. It supports React and React Native, is designed for production use, and can be adopted incrementally. The compiler currently integrates through build tooling such as Babel, Vite, Metro, Rsbuild, and supported Next.js versions.

Enabling the compiler does not guarantee that every component or expression will be cached. It analyzes eligible components and Hooks, skips code it cannot safely optimize, and applies caching only where its heuristics find value.

## Existing manual memoization

For new code compiled by React Compiler, prefer clear idiomatic React and let the compiler handle routine memoization. Manual `useMemo` and `useCallback` remain useful escape hatches when you need precise reference stability—for example, for an Effect dependency—or when profiling identifies a boundary the compiler does not optimize as needed.

For an existing codebase, leave established memoization in place initially. Removing it can change compiler output or application behavior, especially if the code incorrectly relies on memoization for correctness. Remove manual memoization only after profiling and testing the change.

## Adoption checklist

1. Upgrade the React Hooks ESLint plugin and fix Rules of React violations.
2. Add the compiler through the integration recommended by your framework or build tool.
3. Start with a limited scope if the application is large or has weak test coverage.
4. Confirm compilation with React DevTools and profile representative interactions.
5. Run end-to-end tests before expanding the rollout or upgrading compiler versions.

The [official React Compiler documentation](https://react.dev/learn/react-compiler) covers installation, incremental adoption, configuration, and troubleshooting.
