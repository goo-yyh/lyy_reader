# Modals

A modal dialog places a focused task above the current page and makes the rest of the interface temporarily unavailable.

The visual layer is straightforward: a full-screen backdrop and a centered panel. The interaction contract is not. A modal must work for keyboard, screen-reader, touch, and pointer users.

According to the [WAI-ARIA modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), a modal should:

- move focus inside when it opens;
- keep `Tab` and `Shift + Tab` inside the dialog;
- close when the user presses `Escape`;
- restore focus to the trigger, or another logical element, when it closes;
- make the rest of the page inert;
- expose `role="dialog"`, `aria-modal="true"`, and an accessible name;
- include a visible button that closes the dialog.

Pointer users also expect a backdrop, optional outside-click dismissal, and disabled background scrolling.

## Why portals matter

A modal rendered inside an arbitrary layout container can be clipped by `overflow`, transformed stacking contexts, or a local `z-index`. `createPortal` places the modal DOM under `document.body` while keeping it in the same React tree.

Context still works through a portal, and events bubble according to the React tree rather than the physical DOM tree. See the official [`createPortal` reference](https://react.dev/reference/react-dom/createPortal).

## A complete learning implementation

This implementation uses:

- `createPortal` for DOM placement;
- `react-focus-lock` for focus containment and initial focus;
- `react-remove-scroll` for scroll locking;
- the native `inert` property to disable the application root;
- explicit dialog semantics and labels.

Install the dependencies:

```bash
npm install lucide-react react-focus-lock react-remove-scroll
```

```jsx
// App.js
import {
  useState,
} from 'react';

import Modal from './Modal';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
      >
        Open account help
      </button>

      {isOpen && (
        <Modal
          title="Account help"
          description="Choose a support option."
          onDismiss={() => setIsOpen(false)}
        >
          <p>
            Visit the help center or contact support.
          </p>
          <a href="/help">Open the help center</a>
        </Modal>
      )}
    </main>
  );
}

export default App;
```

```jsx
// Modal.js
import {
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import FocusLock from 'react-focus-lock';
import {
  RemoveScroll,
} from 'react-remove-scroll';

import styles from './Modal.module.css';

function Modal({
  title,
  description,
  onDismiss,
  children,
}) {
  const titleId = useId();
  const descriptionId = useId();
  const previouslyFocused = useRef(null);
  const [portalRoot, setPortalRoot] = useState(null);

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  useEffect(() => {
    previouslyFocused.current =
      document.activeElement;

    const appRoot =
      document.getElementById('root');

    if (appRoot) {
      appRoot.inert = true;
    }

    return () => {
      if (appRoot) {
        appRoot.inert = false;
      }

      previouslyFocused.current?.focus();
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onDismiss();
      }
    }

    window.addEventListener(
      'keydown',
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      );
    };
  }, [onDismiss]);

  if (portalRoot === null) {
    return null;
  }

  return createPortal(
    <FocusLock>
      <RemoveScroll>
        <div
          className={styles.wrapper}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onDismiss();
            }
          }}
        >
          <section
            aria-describedby={
              description ? descriptionId : undefined
            }
            aria-labelledby={titleId}
            aria-modal="true"
            className={styles.dialog}
            role="dialog"
          >
            <button
              aria-label="Close dialog"
              className={styles.closeButton}
              type="button"
              onClick={onDismiss}
            >
              <X aria-hidden="true" />
            </button>

            <h2 id={titleId}>{title}</h2>

            {description && (
              <p id={descriptionId}>
                {description}
              </p>
            )}

            <div className={styles.body}>
              {children}
            </div>
          </section>
        </div>
      </RemoveScroll>
    </FocusLock>,
    portalRoot
  );
}

export default Modal;
```

```css
/* Modal.module.css */
.wrapper {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  overflow-y: auto;
  padding: 24px;
  background: hsl(220deg 20% 10% / 0.65);
}

.dialog {
  position: relative;
  width: min(100%, 560px);
  max-height: calc(100dvh - 48px);
  overflow-y: auto;
  border-radius: 12px;
  background: white;
  color: hsl(220deg 20% 15%);
  padding: 32px;
  box-shadow: 0 24px 80px hsl(220deg 40% 2% / 0.4);
}

.closeButton {
  position: absolute;
  top: 12px;
  right: 12px;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
}

.closeButton:focus-visible {
  outline: 3px solid hsl(220deg 90% 55%);
  outline-offset: 2px;
}

.body {
  margin-top: 16px;
}
```

The close button is the first interactive element, so `FocusLock` focuses it when the dialog mounts. In a confirmation dialog, initial focus may belong on the least destructive action instead. For long, structured content, focus the dialog heading or a `tabIndex={-1}` container so users can read from the beginning.

The outside-click handler only dismisses when the wrapper itself is clicked. A click inside the dialog bubbles to the wrapper, but `event.target !== event.currentTarget`, so it does not close the modal.

## Production guidance

This implementation is useful for understanding the responsibilities, but dialog behavior has many browser and assistive-technology edge cases. Prefer the native HTML [`<dialog>` technique](https://www.w3.org/WAI/WCAG22/Techniques/html/H102) or a maintained accessible primitive for production work.

An unstyled dialog library can manage portals, focus, inert background content, outside clicks, Escape handling, and scroll locking while leaving visual design to the application. The following lessons compare current options and migrate this API to one of them.
