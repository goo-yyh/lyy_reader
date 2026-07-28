# Passing Refs Through Wrapper Components

Prop delegation preserves a native element's declarative API. A ref preserves the small part of its imperative API that some consumers genuinely need, such as focusing an input, selecting text, measuring an element, or integrating a DOM-based library.

Refs are an escape hatch. Use props and state for data and rendering; use a ref only when code must interact with the underlying node.

## React 19: `ref` is a prop

In React 19, a function component can receive `ref` as a prop and pass it to a native element:

```jsx
function TextInput({
  ref,
  id,
  label,
  ...inputProps
}) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;

  return (
    <div className="text-input">
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        {...inputProps}
        ref={ref}
        id={appliedId}
      />
    </div>
  );
}
```

The consumer's ref now points to the actual input:

```jsx
function SearchBox() {
  const inputRef = React.useRef(null);

  function focusSearch() {
    inputRef.current?.focus();
  }

  return (
    <section>
      <TextInput
        ref={inputRef}
        label="Search"
        type="search"
      />
      <button
        type="button"
        onClick={focusSearch}
      >
        Focus search
      </button>
    </section>
  );
}
```

After the input mounts, `inputRef.current` contains its DOM node. React sets it back to `null` when that node unmounts.

Forward the ref to the element that best represents the component's public behavior. For `TextInput`, callers expect to focus or select the input, not the surrounding `<div>`. Changing the ref target later is therefore a breaking API change.

## React 18 and earlier: `forwardRef`

Before React 19, `ref` was not delivered to ordinary function components. The wrapper had to opt in with [`forwardRef`](https://react.dev/reference/react/forwardRef):

```jsx
const TextInput = React.forwardRef(function TextInput(
  {
    id,
    label,
    ...inputProps
  },
  ref
) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;

  return (
    <div className="text-input">
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        {...inputProps}
        ref={ref}
        id={appliedId}
      />
    </div>
  );
});
```

The consumer syntax is identical: `<TextInput ref={inputRef} />`. Only the component implementation changes. React 19 still supports `forwardRef` for compatibility, but new React 19 code can pass `ref` as a prop directly.

## Ref typing

For a React 19 TypeScript wrapper, inherit the native element contract including its ref:

```tsx
type TextInputProps = {
  label: React.ReactNode;
} & React.ComponentPropsWithRef<'input'>;

function TextInput({
  ref,
  id,
  label,
  ...inputProps
}: TextInputProps) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;

  return (
    <div className="text-input">
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        {...inputProps}
        ref={ref}
        id={appliedId}
      />
    </div>
  );
}
```

Expose the DOM node only when that is a stable and useful contract. A complex component can instead expose a smaller imperative handle, but a declarative prop should remain the first choice whenever possible.
