# Exercise

## Portal an accessible toast shelf

Build a `ToastShelf` that renders visual notifications under `document.body` without moving keyboard focus.

### Acceptance criteria

- Keep `ToastShelf` mounted even when there are no toasts, so its live region exists before a message is added.
- Select `document.body` only after the component mounts, making the component safe to render on a server.
- Render the shelf with `createPortal`.
- Use a persistent polite live region for ordinary status messages.
- Keep the visual list separate from the live announcement so removing a toast is not announced as new content.
- Give every toast a stable key and a labelled dismiss button.
- Do not use `aria-live="assertive"` for routine confirmations.

## Solution

```jsx
// App.js
import { useState } from 'react';

import ToastShelf from './ToastShelf';

function App() {
  const [toasts, setToasts] = useState([]);

  function addToast(message) {
    setToasts((currentToasts) => [
      ...currentToasts,
      {
        id: crypto.randomUUID(),
        message,
      },
    ]);
  }

  function dismissToast(id) {
    setToasts((currentToasts) =>
      currentToasts.filter(
        (toast) => toast.id !== id
      )
    );
  }

  return (
    <main>
      <button
        type="button"
        onClick={() => {
          addToast('Preferences saved.');
        }}
      >
        Save preferences
      </button>

      <ToastShelf
        toasts={toasts}
        onDismiss={dismissToast}
      />
    </main>
  );
}

export default App;
```

```jsx
// ToastShelf.js
import {
  useEffect,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

import styles from './ToastShelf.module.css';

function ToastShelf({ toasts, onDismiss }) {
  const [portalRoot, setPortalRoot] =
    useState(null);

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  if (portalRoot === null) {
    return null;
  }

  const latestToast = toasts.at(-1);

  return createPortal(
    <>
      <div
        aria-atomic="true"
        aria-live="polite"
        className={styles.visuallyHidden}
        role="status"
      >
        {latestToast?.message ?? ''}
      </div>

      <section
        aria-label="Notifications"
        className={styles.shelf}
      >
        <ol>
          {toasts.map((toast) => (
            <li key={toast.id}>
              <span>{toast.message}</span>
              <button
                aria-label={`Dismiss: ${toast.message}`}
                type="button"
                onClick={() => onDismiss(toast.id)}
              >
                <X aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </section>
    </>,
    portalRoot
  );
}

export default ToastShelf;
```

```css
/* ToastShelf.module.css */
.shelf {
  position: fixed;
  z-index: 1000;
  right: 24px;
  bottom: 24px;
  width: min(360px, calc(100vw - 48px));
}

.shelf ol {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.shelf li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border-radius: 8px;
  background: hsl(220deg 20% 15%);
  color: white;
  padding: 12px 16px;
}

.visuallyHidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
}
```

`role="status"` is appropriate for advisory information and is implicitly polite. The explicit attributes make the intended announcement behavior easy to inspect. Reserve `role="alert"` or an assertive live region for important, time-sensitive messages, and avoid automatically removing content before users have enough time to perceive it. See the WAI guidance for [`role="status"`](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA22) and the [alert pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alert/).
