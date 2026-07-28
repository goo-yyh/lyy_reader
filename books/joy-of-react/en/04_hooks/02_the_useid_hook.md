# The useId Hook

Reusable components often need IDs to connect DOM elements—for example, to associate a `<label>` with an input or to set `aria-describedby`. HTML IDs must be unique within the document, but a component cannot know how many instances the page will render.

A component could require an `id` prop, but that distributes the work of generating and checking unique values to every call site. React's `useId` provides a stable, instance-related ID from inside the component.

## Stable IDs for component instances

Call `useId` at the top level of the component:

```js
function LoginForm() {
  const id = React.useId();
}
```

Each `LoginForm` instance receives a different value, and the same instance keeps that value across re-renders. Treat the returned string as an opaque identifier: do not depend on its exact format, and do not use it to generate keys for list items. List keys should come from the data.

When one component needs several related IDs, generate one base value and append stable suffixes such as `${id}-email` and `${id}-password`.

> Server-rendering benefit
>
> Given matching component trees on the server and client, `useId` produces corresponding values and avoids hydration conflicts caused by random IDs. React can coordinate this across the tree; a random number or global counter cannot reproduce it reliably.
