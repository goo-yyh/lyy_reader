# Solution

This solution develops the toast system in six small steps. The snippets focus on the state model, component API, accessibility, and reusable behavior; the starter repository contains the surrounding styles and file structure.

## Exercise 1: Wiring up form controls

The textarea and radio group should be controlled by React state. Keep the selected variant in one state variable and derive the radio buttons from the list of valid options:

```jsx
const VARIANT_OPTIONS = [
  'notice',
  'warning',
  'success',
  'error',
];

function ToastPlayground() {
  const [message, setMessage] = React.useState('');
  const [variant, setVariant] = React.useState(
    VARIANT_OPTIONS[0]
  );

  return (
    <form>
      <label htmlFor="message">Message</label>
      <textarea
        id="message"
        value={message}
        onChange={(event) => {
          setMessage(event.currentTarget.value);
        }}
      />

      <fieldset>
        <legend>Variant</legend>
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
      </fieldset>
    </form>
  );
}
```

All four radio inputs share the same `name`, so the browser treats them as one group. The `checked` expression binds each input to the single `variant` value. Naming the callback parameter `option` also avoids shadowing the outer `variant` state variable.

## Exercise 2: Live-editable toast preview

The `Toast` component needs three inputs:

- `variant` selects the color and icon;
- `children` supplies the message;
- `onDismiss` lets the parent decide what dismissal means.

```jsx
const ICONS_BY_VARIANT = {
  notice: Info,
  warning: AlertTriangle,
  success: CheckCircle,
  error: AlertOctagon,
};

function Toast({ variant, onDismiss, children }) {
  const Icon = ICONS_BY_VARIANT[variant];

  return (
    <div className={`${styles.toast} ${styles[variant]}`}>
      <div className={styles.iconContainer}>
        <Icon size={24} aria-hidden="true" />
      </div>
      <p className={styles.content}>{children}</p>
      <button
        className={styles.closeButton}
        onClick={onDismiss}
        aria-label="Dismiss notification"
      >
        <X size={24} aria-hidden="true" />
      </button>
    </div>
  );
}
```

`styles[variant]` uses the state value as an object key. Assigning the selected icon component to the capitalized `Icon` variable lets JSX render it like any other component.

The preview area can conditionally render one toast:

```jsx
const [isVisible, setIsVisible] = React.useState(false);

{isVisible && (
  <Toast
    variant={variant}
    onDismiss={() => setIsVisible(false)}
  >
    {message}
  </Toast>
)}
```

This boolean model is sufficient for a single preview. The next exercise replaces it with a collection.

## Exercise 3: Toast shelf

Multiple notifications require an array of records. Each record stores a stable ID, message, and variant:

```jsx
const [toasts, setToasts] = React.useState([]);

function handleCreateToast(event) {
  event.preventDefault();

  const newToast = {
    id: crypto.randomUUID(),
    message,
    variant,
  };

  setToasts((currentToasts) => [
    ...currentToasts,
    newToast,
  ]);

  setMessage('');
  setVariant(VARIANT_OPTIONS[0]);
}

function handleDismissToast(id) {
  setToasts((currentToasts) =>
    currentToasts.filter((toast) => toast.id !== id)
  );
}
```

The functional state updaters are important when several additions or removals are queued before React renders again. They always receive the latest pending array. `crypto.randomUUID()` is called when the user creates a toast, and the resulting ID serves both as the React key and as the dismissal target.

Use a real form so keyboard users can submit with Enter:

```jsx
<form onSubmit={handleCreateToast}>
  {/* Controlled message and variant fields */}
  <Button type="submit">Pop Toast!</Button>
</form>
```

`ToastShelf` maps data to components and keeps the stable key on the outermost repeated element:

```jsx
function ToastShelf({
  toasts,
  onDismissToast,
}) {
  return (
    <ol className={styles.wrapper}>
      {toasts.map((toast) => (
        <li
          key={toast.id}
          className={styles.toastWrapper}
        >
          <Toast
            variant={toast.variant}
            onDismiss={() => onDismissToast(toast.id)}
          >
            {toast.message}
          </Toast>
        </li>
      ))}
    </ol>
  );
}
```

## Exercise 4: Context

Toast state belongs at application scope because notifications can originate from many unrelated features. A provider centralizes the collection and exposes a small command API:

```jsx
const ToastContext = React.createContext(null);

export function useToast() {
  const value = React.useContext(ToastContext);

  if (value === null) {
    throw new Error(
      'useToast must be used inside ToastProvider'
    );
  }

  return value;
}

function ToastProvider({ children }) {
  const [toasts, setToasts] = React.useState([]);

  function createToast(message, variant) {
    const newToast = {
      id: crypto.randomUUID(),
      message,
      variant,
    };

    setToasts((currentToasts) => [
      ...currentToasts,
      newToast,
    ]);
  }

  function dismissToast(id) {
    setToasts((currentToasts) =>
      currentToasts.filter((toast) => toast.id !== id)
    );
  }

  function dismissAllToasts() {
    setToasts([]);
  }

  const value = {
    toasts,
    createToast,
    dismissToast,
    dismissAllToasts,
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
    </ToastContext.Provider>
  );
}
```

The guard in `useToast` converts a missing provider into an immediate, descriptive error instead of a later destructuring failure.

Wrap the part of the application that needs notifications:

```jsx
function App() {
  return (
    <ToastProvider>
      <ToastPlayground />
      <Footer />
    </ToastProvider>
  );
}
```

`ToastPlayground`, `ToastShelf`, and `Toast` can now call `useToast()` instead of threading state and handlers through intermediate props.

## Exercise 5: Keyboard and screen reader support

Non-urgent notifications should not steal focus. Keep the live region mounted, announce additions politely, and provide an accessible name for the region:

```jsx
function ToastShelf() {
  const { toasts, dismissToast } = useToast();

  return (
    <ol
      className={styles.wrapper}
      role="region"
      aria-live="polite"
      aria-label="Notifications"
    >
      {toasts.map((toast) => (
        <li
          key={toast.id}
          className={styles.toastWrapper}
        >
          <Toast
            variant={toast.variant}
            onDismiss={() => dismissToast(toast.id)}
          >
            {toast.message}
          </Toast>
        </li>
      ))}
    </ol>
  );
}
```

The region must exist before notifications are inserted; mounting the live region and its first message simultaneously is not announced consistently by every screen reader.

Include the variant in accessible text, hide decorative icons, and give the icon-only button a useful label:

```jsx
function Toast({ variant, onDismiss, children }) {
  const Icon = ICONS_BY_VARIANT[variant];

  return (
    <div className={`${styles.toast} ${styles[variant]}`}>
      <div className={styles.iconContainer}>
        <Icon size={24} aria-hidden="true" />
      </div>
      <p className={styles.content}>
        <VisuallyHidden>{variant}: </VisuallyHidden>
        {children}
      </p>
      <button
        className={styles.closeButton}
        onClick={onDismiss}
        aria-label="Dismiss notification"
      >
        <X size={24} aria-hidden="true" />
      </button>
    </div>
  );
}
```

An Escape shortcut can dismiss all notifications without moving focus:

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

A production application should coordinate global keyboard shortcuts so that Escape is not also consumed by a modal, menu, or another active interaction.

## Exercise 6: Extracting a custom Hook

The event-listener lifecycle is reusable. Extract it into a Hook that accepts the key and callback:

```jsx
function useKeydown(key, callback) {
  React.useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === key) {
        callback(event);
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [key, callback]);
}
```

The provider supplies a stable callback and consumes the Hook:

```jsx
const dismissAllToasts = React.useCallback(() => {
  setToasts([]);
}, []);

useKeydown('Escape', dismissAllToasts);
```

The dependency list is complete, the listener is removed whenever its inputs change or the component unmounts, and the Hook remains generic enough for other keyboard interactions.

The finished implementation can also be inspected on the repository's [`solution` branch](https://github.com/joy-of-react/project-toast/tree/solution), but the branch is a reference implementation rather than a substitute for understanding the state and accessibility decisions above.
