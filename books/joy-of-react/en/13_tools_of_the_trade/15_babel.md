# Babel

Babel is a programmable JavaScript compiler. It parses source code into a syntax tree, applies configured transformations, and generates JavaScript. React toolchains have used it to transform JSX, newer JavaScript syntax, and TypeScript syntax.

For example, a JSX transform can turn:

```jsx
function Greeting({ name }) {
  return <p>Hello, {name}!</p>;
}
```

into output conceptually similar to:

```js
import { jsxs as _jsxs } from 'react/jsx-runtime';

function Greeting({ name }) {
  return _jsxs('p', { children: ['Hello, ', name, '!'] });
}
```

The exact generated code is an implementation detail that changes with compiler version, JSX runtime, optimization mode, and target configuration. React elements should be treated as opaque values rather than coupled to this output.

## Transformations need a target

There is no universally “browser-friendly JavaScript.” A project declares which runtimes it supports, and tools transform only what those targets need. Transforming fewer features can reduce build work and preserve syntax that modern engines optimize well.

Common Babel presets group transformations:

- `@babel/preset-env` selects JavaScript transforms for declared targets.
- `@babel/preset-react` transforms JSX and supports the automatic JSX runtime.
- `@babel/preset-typescript` removes TypeScript syntax.

Removing TypeScript syntax is not type checking. Run the TypeScript checker separately when type safety is part of the project.

Syntax transformation also does not automatically provide missing runtime APIs such as a new array method. Those require an appropriate polyfill or an alternative implementation selected according to the target environment. Keep polyfill strategy explicit so code does not silently modify globals or ship unnecessary bytes.

## Babel's place in a modern toolchain

Babel can also power custom plugins, test transforms, and framework-specific compilation. Many projects instead use SWC, esbuild, a TypeScript compiler, or another transformer for some stages. A single framework may combine several tools.

The important questions are not which brand performs every transformation, but:

1. What syntax enters the stage?
2. Which runtimes must execute the output?
3. Are types checked or merely erased?
4. Where do required runtime APIs come from?
5. Are development and production transformations equivalent where correctness requires it?

Use the framework or build tool's supported configuration first. Add a custom compiler layer only when a concrete transformation or compatibility need justifies the extra maintenance.
