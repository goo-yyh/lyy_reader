# Converting Our Modal

The manual modal from the previous lesson has a useful application-facing API:

```jsx
<Modal
  isOpen={isModalOpen}
  title="Log in"
  description="Enter your account details."
  onDismiss={() => setIsModalOpen(false)}
>
  <LoginForm />
</Modal>
```

We can keep that API while replacing the low-level implementation with the current [Headless UI Dialog](https://headlessui.com/react/dialog).

Headless UI v2 builds dialogs from several parts:

```jsx
import {
  Description,
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react';
```

- `Dialog` controls the open state and dismissal behavior.
- `DialogBackdrop` renders the visual overlay.
- `DialogPanel` marks the interactive panel. A click outside it calls `onClose`.
- `DialogTitle` supplies the accessible name.
- `Description` supplies an optional accessible description.

These are unstyled primitives. Headless UI handles dialog semantics, Escape, outside clicks, focus trapping, focus restoration, inert background content, scroll locking, and portal rendering; the application still owns the visual design and meaningful labels.

## Complete application usage

```jsx
// Header.js
import {
  useState,
} from 'react';

import LoginForm from './LoginForm';
import Modal from './Modal';

function Header() {
  const [isModalOpen, setIsModalOpen] =
    useState(false);

  return (
    <header>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
      >
        Log in
      </button>

      <Modal
        description="Enter your email and password."
        isOpen={isModalOpen}
        title="Log in"
        onDismiss={() => setIsModalOpen(false)}
      >
        <LoginForm />
      </Modal>
    </header>
  );
}

export default Header;
```

The wrapper remains controlled: its caller owns `isOpen`, and Headless UI reports dismissal through `onClose`.

## Complete `Modal` wrapper

```jsx
// Modal.js
import {
  Description,
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react';
import { X } from 'lucide-react';

import styles from './Modal.module.css';

function Modal({
  title,
  description,
  isOpen,
  onDismiss,
  children,
}) {
  return (
    <Dialog
      className={styles.wrapper}
      open={isOpen}
      onClose={onDismiss}
    >
      <DialogBackdrop
        className={styles.backdrop}
      />

      <div className={styles.viewport}>
        <DialogPanel className={styles.dialog}>
          <button
            aria-label="Close dialog"
            className={styles.closeButton}
            type="button"
            onClick={onDismiss}
          >
            <X aria-hidden="true" />
          </button>

          <DialogTitle className={styles.title}>
            {title}
          </DialogTitle>

          {description && (
            <Description
              className={styles.description}
            >
              {description}
            </Description>
          )}

          <div className={styles.body}>
            {children}
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}

export default Modal;
```

```css
/* Modal.module.css */
.wrapper {
  position: relative;
  z-index: 1000;
}

.backdrop {
  position: fixed;
  inset: 0;
  background: hsl(220deg 20% 10% / 0.65);
}

.viewport {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  overflow-y: auto;
  padding: 24px;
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

.title {
  margin: 0;
  padding-right: 48px;
}

.description {
  color: hsl(220deg 10% 40%);
}

.body {
  margin-top: 20px;
}
```

Headless UI renders the dialog in a portal automatically. That lets the fixed overlay escape clipping and stacking contexts in the component's original DOM location.

By default, Headless UI focuses the dialog itself and traps subsequent tab navigation inside it. If a specific control should receive initial focus, apply `autoFocus` to a Headless UI control or `data-autofocus` to another focusable element. Choose the target based on the task; a destructive confirmation should usually focus the least destructive action.

## Why keep an application wrapper?

Using `Dialog` directly at every call site would repeat styling, close-button markup, labels, and layout. An application-owned `Modal` wrapper provides:

1. A consistent prop API such as `isOpen`, `onDismiss`, `title`, and `description`.
2. One place to enforce visual design and accessible defaults.
3. A migration boundary if the underlying primitive changes later.

Keep the wrapper thin enough that callers can still provide the actual dialog content and choose task-specific actions. The wrapper should standardize shared behavior, not hide every capability of the underlying primitive.

> Version note
>
> Headless UI v1 examples use APIs such as `Dialog.Panel`, `Dialog.Title`, and `Dialog.Description`. Current v2 code uses the separate `DialogPanel`, `DialogTitle`, and `Description` exports shown above. Match examples to the installed major version.
