# Hints

Use these hints progressively. Start with the first hint for an exercise, return to the code, and reveal more only when the current obstacle is clear.

## Exercise 1: Wiring up form controls

### Identify the state

The form has two independent values:

```jsx
const [message, setMessage] = React.useState('');
const [variant, setVariant] = React.useState('notice');
```

Bind the textarea with `value` and `onChange`. For the radio group, render one input per option and bind `checked` to a comparison:

```jsx
{VARIANT_OPTIONS.map((option) => {
  const id = `variant-${option}`;

  return (
    <label key={option} htmlFor={id}>
      <input
        id={id}
        type="radio"
        name="variant"
        value={option}
        checked={variant === option}
        onChange={(event) => {
          setVariant(event.currentTarget.value);
        }}
      />
      {option}
    </label>
  );
})}
```

Every radio input needs the same `name`, a unique `id`, and a stable `key`. Use `option` rather than `variant` as the map parameter so it does not shadow the state variable.

## Exercise 2: Live-editable toast preview

### Design the prop API

The component needs a variant, message content, and a dismissal callback. Either a `message` prop or `children` can carry the content; `children` makes the component flexible:

```jsx
<Toast
  variant={variant}
  onDismiss={() => setIsVisible(false)}
>
  {message}
</Toast>
```

### Select dynamic styles and components

CSS Modules exports an object, so a runtime key requires bracket notation:

```jsx
<div className={`${styles.toast} ${styles[variant]}`}>
```

Choose the icon component from the lookup table, assign it to a capitalized variable, and render it:

```jsx
const Icon = ICONS_BY_VARIANT[variant];

<Icon size={24} aria-hidden="true" />
```

### Show and hide the preview

A boolean is enough while the UI contains only one Toast:

```jsx
const [isVisible, setIsVisible] = React.useState(false);
```

Set it to `true` when the form is submitted and to `false` from the close button. Do not make `Toast` own this state: the parent decides whether the component exists.

## Exercise 3: Toast shelf

### Replace the boolean with a collection

Each toast needs the data required to render it and a stable identity:

```js
{
  id: crypto.randomUUID(),
  message,
  variant,
}
```

Store these records in an array. Add and remove them immutably with functional state updaters:

```jsx
setToasts((currentToasts) => [
  ...currentToasts,
  newToast,
]);

setToasts((currentToasts) =>
  currentToasts.filter((toast) => toast.id !== id)
);
```

### Create on form submission

Wrap the controls in a `<form>` and add the toast in `onSubmit`. Call `event.preventDefault()`, append the record, then reset `message` and `variant`.

### Render and dismiss the correct record

Map inside `ToastShelf`. Put `key={toast.id}` on the repeated `<li>`, not on a nested child:

```jsx
{toasts.map((toast) => (
  <li key={toast.id}>
    <Toast
      variant={toast.variant}
      onDismiss={() => dismissToast(toast.id)}
    >
      {toast.message}
    </Toast>
  </li>
))}
```

Avoid array indexes as keys. Removing an item shifts later indexes and can cause React to associate state or DOM with the wrong notification.

## Exercise 4: Context

### Choose the provider's API

Move `toasts` and all functions that change it into `ToastProvider`. Consumers need:

```js
{
  toasts,
  createToast,
  dismissToast,
  dismissAllToasts,
}
```

Create the Context with a sentinel default and wrap access in a custom Hook:

```jsx
const ToastContext = React.createContext(null);

function useToast() {
  const value = React.useContext(ToastContext);

  if (value === null) {
    throw new Error(
      'useToast must be used inside ToastProvider'
    );
  }

  return value;
}
```

### Place the provider high enough

Wrap the common ancestor of every producer and consumer. A component outside this subtree cannot read the value.

After the refactor:

- `ToastPlayground` calls `createToast`;
- `ToastShelf` reads `toasts`;
- each `Toast` calls `dismissToast`.

The visible behavior should not change. This is a state-ownership refactor, not a feature.

## Exercise 5: Keyboard and screen reader support

### Dismiss with Escape

Register one global `keydown` listener in the Provider, where `dismissAllToasts` is available:

```jsx
React.useEffect(() => {
  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      dismissAllToasts();
    }
  }

  window.addEventListener('keydown', handleKeyDown);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };
}, [dismissAllToasts]);
```

The cleanup must remove the exact same event type and function reference.

### Announce notifications without moving focus

Keep the shelf mounted and mark it as a polite live region:

```jsx
<ol
  role="region"
  aria-live="polite"
  aria-label="Notifications"
>
  {/* Toast items */}
</ol>
```

`polite` queues non-urgent updates until the screen reader reaches a graceful pause. Reserve assertive announcements for genuinely time-sensitive information.

Add the visually encoded variant to screen-reader text:

```jsx
<p>
  <VisuallyHidden>{variant}: </VisuallyHidden>
  {children}
</p>
```

Label the icon-only close button with `aria-label`, and hide decorative SVG icons with `aria-hidden="true"`.

## Exercise 6: Extracting a custom Hook

### Separate reusable lifecycle from application behavior

The reusable part is “subscribe to a key and call a callback”, not “dismiss Toasts”. A suitable API is:

```jsx
useKeydown('Escape', dismissAllToasts);
```

Inside `useKeydown`, add the listener in an Effect, remove it in cleanup, and list both `key` and `callback` as dependencies.

If the caller creates a new callback every render, the Effect will resubscribe every render. That is correct but unnecessary here, so stabilize the provider callback:

```jsx
const dismissAllToasts = React.useCallback(() => {
  setToasts([]);
}, []);
```

Do not suppress the dependency linter. A reusable Hook should make its reactive inputs explicit and keep setup and cleanup symmetrical.

For the accessibility reasoning behind the live region, see MDN's [ARIA live regions guide](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions).
