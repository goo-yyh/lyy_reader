# Webpack and Module Bundling

Webpack is a static module bundler. Starting from one or more entry modules, it follows imports to build a dependency graph, transforms supported modules and assets, and emits browser-loadable files.

Compilation and bundling answer different questions:

- A compiler transforms the syntax or representation of a module.
- A bundler decides how modules and assets are connected and packaged.

A build tool may combine both, and may use different engines in development and production.

## The module graph

Given an entry such as `src/main.jsx`, a bundler discovers direct and transitive imports. It can then:

- Emit content-hashed filenames for long-lived caching.
- Split code into route or feature chunks loaded on demand.
- Remove provably unused exports when module semantics allow it.
- Process CSS, images, and other declared asset types.
- Produce source maps that relate generated code to source files.

An import such as this depends on the toolchain:

```jsx
import catUrl from './cat.jpg';

export function CatAvatar() {
  return <img src={catUrl} alt="A cat resting on a chair" />;
}
```

The `import` syntax is JavaScript, but browsers do not natively give a JPEG module the same exported URL value. A configured bundler interprets the asset, emits or inlines it, and replaces the import with a usable URL. The exact behavior belongs to that tool's asset rules.

## Webpack configuration concepts

A small configuration illustrates the main responsibilities:

```js
// webpack.config.js
import path from 'node:path';

export default {
  mode: 'production',
  entry: './src/main.js',
  output: {
    path: path.resolve('dist'),
    filename: '[name].[contenthash].js',
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
};
```

- **Entry** selects graph roots.
- **Output** controls emitted paths and names.
- **Loaders** transform matched module types.
- **Plugins** participate in broader build stages such as HTML generation or asset extraction.
- **Mode** enables appropriate development or production defaults.

Real applications also define target environments, development servers, code splitting, CSS extraction, and framework integration. Prefer the framework's supported configuration surface before overriding its internal bundler.

Development speed, production optimization, server rendering, and deployment output are distinct concerns. Vite, Webpack-based tools, Turbopack, and other systems make different tradeoffs, but the graph model remains useful: begin at an entry, follow dependencies, transform known types, split where appropriate, and emit assets for a defined runtime.
