# CSS Modules

CSS Modules keep class names local to the file that declares them. They are a build-tool feature rather than a browser CSS feature.

Suppose a `Sidenote` component uses this markup:

```jsx
function Sidenote({ title, children }) {
  return (
    <aside>
      <h3>{title}</h3>
      <p>{children}</p>
    </aside>
  );
}
```

Its stylesheet can use short, responsibility-focused names:

```css
/* Sidenote.module.css */
.wrapper {
  padding: 1rem;
  border-inline-start: 4px solid hsl(250deg 80% 60%);
}

.title {
  margin-block: 0 0.5rem;
}
```

Importing the module produces a mapping from local source names to generated names:

```jsx
import styles from './Sidenote.module.css';

function Sidenote({ title, children }) {
  return (
    <aside className={styles.wrapper}>
      <h3 className={styles.title}>{title}</h3>
      <p>{children}</p>
    </aside>
  );
}
```

Conceptually, `styles` looks like:

```js
{
  wrapper: "_components_Sidenote_module__wrapper",
  title: "_components_Sidenote_module__title",
}
```

The exact generated strings are an implementation detail. Development builds often preserve readable file and class names; production builds may use hashes or shorter identifiers. The build tool rewrites both the CSS selectors and the imported mapping so they continue to agree.

## Why local scope helps

Two files can both declare `.wrapper` without accidentally styling each other's elements:

```text
Sidenote.module.css  ->  .Sidenote_wrapper_a1b2
Dialog.module.css    ->  .Dialog_wrapper_c3d4
```

This removes most global naming collisions, but it does not make CSS architecture automatic:

- The cascade still applies when an element receives several generated classes.
- Global selectors, resets, custom properties, and `:global(...)` rules still need clear ownership.
- Class names should still communicate their local responsibility to maintainers.
- Generated names are stable only according to the current tool configuration; application logic and tests should not hard-code them.

## Import naming

`styles` is only a local JavaScript variable. It can be named `classes`, `css`, or anything else:

```js
import classes from './Sidenote.module.css';
```

Use one convention consistently. The module's exported keys come from the local class names, while the values are the build tool's generated selectors.

## Toolchain boundary

How CSS reaches the browser depends on the framework and build mode. A development server may inject a `<style>` element, while a production build may extract CSS into separate files. Treat the module import and local scoping behavior as the contract; inspect the documentation for the installed tool before relying on output filenames, hashing rules, composition syntax, or server-rendering behavior.
