# Portals

A portal renders React children into a different location in the DOM:

```jsx
import { createPortal } from 'react-dom';

createPortal(children, domNode);
```

This is useful for interface layers such as dialogs, popovers, tooltips, and notifications. Those elements may need to escape an ancestor with `overflow: hidden`, a transformed containing block, or an inconvenient stacking context.

## DOM placement versus React ownership

A portal changes only the physical DOM placement. The portal content remains a child in the original React tree:

- it receives Context from its React ancestors;
- its lifecycle remains part of the same React root;
- events bubble through the React tree, not through its new DOM ancestry.

For example, clicking the portal button also calls the React ancestor's click handler:

```jsx
import { createPortal } from 'react-dom';

function Example() {
  return (
    <div
      onClick={() => {
        console.log('React ancestor clicked');
      }}
    >
      <p>This paragraph stays here.</p>

      {createPortal(
        <button type="button">
          This button is under document.body
        </button>,
        document.body
      )}
    </div>
  );
}
```

If that propagation is unwanted, handle it deliberately with `stopPropagation`, or move the portal higher in the React tree. Do not assume DOM ancestry will stop a React event.

## An SSR-safe portal wrapper

`document` does not exist during server rendering. This wrapper waits until the component mounts in the browser before selecting a target:

```jsx
// Portal.js
import {
  useEffect,
  useState,
} from 'react';
import { createPortal } from 'react-dom';

function Portal({ children }) {
  const [container, setContainer] =
    useState(null);

  useEffect(() => {
    setContainer(document.body);
  }, []);

  if (container === null) {
    return null;
  }

  return createPortal(children, container);
}

export default Portal;
```

Here is a complete non-modal notice that uses the wrapper:

```jsx
// LayeredNotice.js
import Portal from './Portal';
import styles from './LayeredNotice.module.css';

function LayeredNotice({ children, onDismiss }) {
  return (
    <Portal>
      <aside
        aria-label="Notice"
        className={styles.notice}
      >
        <div>{children}</div>
        <button
          type="button"
          onClick={onDismiss}
        >
          Dismiss
        </button>
      </aside>
    </Portal>
  );
}

export default LayeredNotice;
```

```css
/* LayeredNotice.module.css */
.notice {
  position: fixed;
  z-index: 1000;
  right: 24px;
  bottom: 24px;
  width: min(360px, calc(100vw - 48px));
  border: 1px solid;
  border-radius: 12px;
  background: white;
  color: black;
  padding: 16px;
  box-shadow: 0 16px 48px hsl(0deg 0% 0% / 0.25);
}
```

Client-only applications may portal directly to `document.body`. A dedicated container such as `<div id="layers"></div>` is also valid when the application needs a predictable style or stacking boundary. The target node must already exist, and switching to a different target recreates the portal content.

## What a portal does not provide

A portal does not add dialog semantics, trap focus, restore focus, make the background inert, lock scrolling, or handle `Escape`. It only changes DOM placement.

For a modal, use the native `<dialog>` element correctly or a maintained accessible dialog primitive. If you build one manually, follow the [WAI-ARIA modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). The official [`createPortal` reference](https://react.dev/reference/react-dom/createPortal) documents the API and event behavior.
