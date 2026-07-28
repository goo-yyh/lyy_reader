# JavaScript Modules

ECMAScript modules give each file its own scope and define explicit dependencies with `import` and `export`.

In a browser, load an entry module with:

```html
<script type="module" src="/app.js"></script>
```

Modules use strict mode automatically and are deferred by default. Top-level declarations stay inside the module instead of becoming properties on `window`.

## Named exports

A module can expose multiple named values:

```js
// math.js
export const PI = Math.PI;

export function double(number) {
  return number * 2;
}
```

Import exactly the names that are needed:

```js
// app.js
import { PI, double } from './math.js';

console.log(double(PI));
```

Named imports must match the exported names, but `as` can create a local alias:

```js
import {
  double as doubleNumber,
} from './math.js';
```

Exports can also be listed after declarations:

```js
const minimum = 0;
const maximum = 100;

export { minimum, maximum };
```

Imported bindings are read-only in the importing module, but they are **live bindings**: if the exporting module changes an exported `let`, importers observe the new value.

## Default exports

A module can have at most one default export:

```js
// formatDate.js
export default function formatDate(date) {
  return new Intl.DateTimeFormat('en').format(date);
}
```

Default imports omit braces, and the importing module chooses the local name:

```js
import format from './formatDate.js';

console.log(format(new Date()));
```

A module can combine one default export with any number of named exports. Named exports make refactoring and automatic tooling more explicit; a default export can communicate one obvious primary value. Use a consistent project convention rather than mixing styles arbitrarily.

## Specifiers and resolution

In native browser modules, relative specifiers normally include the filename extension:

```js
import { double } from './math.js';
```

Bundlers and some framework resolvers may allow `'./math'`, but that is tool behavior rather than a universal ESM rule.

A bare specifier such as `'react'` is resolved by a package-aware runtime, a bundler, or a browser import map:

```js
import { useState } from 'react';
```

The browser cannot infer a package location from a bare name without such a mapping.

An import used only for its module side effect omits bindings:

```js
import './register-service-worker.js';
```

Prefer explicit APIs when possible; hidden side effects make execution order harder to reason about.

## Static and dynamic imports

Static `import` declarations belong at module top level. Their fixed shape lets tools analyze and split the dependency graph.

`import()` is an expression that loads a module asynchronously:

```js
async function loadEditor() {
  const module = await import('./editor.js');
  return module.createEditor();
}
```

Use dynamic import for optional or route-specific code. It returns a promise and can fail, so production code should expose an appropriate loading and error state.

Modules are evaluated once per resolved module instance. Repeated imports reuse that instance. Avoid relying on fragile circular dependencies, even though the module system can represent cycles.

## Practice

Create three modules:

1. `math.js` exports named `add` and `multiply` functions.
2. `format.js` default-exports a function that formats a label and number.
3. `app.js` imports all three functions and logs `"Total: 14"` for `2 + 3 * 4`.

## Solution

```js
// math.js
export function add(left, right) {
  return left + right;
}

export function multiply(left, right) {
  return left * right;
}
```

```js
// format.js
export default function format(label, value) {
  return `${label}: ${value}`;
}
```

```js
// app.js
import format from './format.js';
import { add, multiply } from './math.js';

const total = add(2, multiply(3, 4));
console.log(format('Total', total)); // Total: 14
```

The explicit imports show both the dependency graph and the distinction between named and default exports.
