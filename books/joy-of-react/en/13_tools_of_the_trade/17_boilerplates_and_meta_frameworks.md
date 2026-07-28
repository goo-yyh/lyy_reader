# Choosing a React Project Foundation

A starter template copies an initial set of files. A build tool owns development and production commands. A framework goes further by defining application architecture: routing, rendering, data loading, server boundaries, asset handling, and deployment conventions.

Choose from product requirements rather than the length of the generated file tree.

## Client application or framework?

A client-focused build tool such as Vite is a strong fit when:

- The application runs primarily in the browser.
- An existing API or backend owns server behavior.
- Server rendering and framework-managed data loading are not requirements.
- The team wants to choose routing and other libraries directly.

A React framework is a strong fit when:

- Public pages benefit from generated or server-rendered HTML.
- Routing, nested layouts, metadata, and data loading should share conventions.
- The product needs server code, streaming, server rendering, or React Server Components.
- The deployment platform supports the framework's runtime and cache model.

Native applications need a native React framework and toolchain rather than a browser build. A component library has different needs again: it should preserve useful modules, type declarations, and peer-dependency boundaries for its consumers.

Create React App played an important historical role but is deprecated for new applications. Existing applications do not require an emergency rewrite; evaluate migration when maintenance, dependency, or feature needs justify it.

## Scaffold with intent

Official starters can create a supported baseline:

```sh
npm create vite@latest
npx create-next-app@latest
```

These commands can download and execute current packages, so verify the package name, review the generated files, and record the resulting lockfile. Options and defaults change over time; consult the selected tool's current documentation rather than copying an old command blindly.

After generation, establish the project contract:

1. Declare the supported Node.js and package-manager versions.
2. Commit one lockfile.
3. Document `dev`, `build`, `test`, `lint`, and type-check commands.
4. Identify which code runs in the browser, server, build process, and edge runtime.
5. Test a production build and deployment early.
6. Keep environment secrets on server-only boundaries.

## Evaluate the whole lifecycle

The fastest development server is not automatically the best production foundation. Compare:

- Rendering and routing requirements.
- Hosting and runtime constraints.
- Cache invalidation and data consistency.
- Accessibility, testing, and observability support.
- Upgrade policy and ecosystem maintenance.
- Team familiarity and ability to debug generated output.
- Migration and lock-in costs.

Framework abstractions save work but do not erase the underlying layers. When something fails, trace the request through the framework, compiler or bundler, Node.js process, and browser runtime. The most durable choice is the smallest supported foundation that satisfies the application's real runtime and delivery needs.
