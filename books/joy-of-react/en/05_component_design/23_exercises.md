# Exercises

## Accessible hamburger navigation

A hamburger button commonly opens a navigation drawer on small screens. Although it is visually similar to a menu, a site-navigation drawer is not usually an ARIA `menu`: it contains ordinary navigation links, not application commands with menu keyboard behavior.

Build the drawer as a modal dialog containing a labelled `<nav>`.

### Acceptance criteria

- The trigger is a real button with an accessible name, `aria-expanded`, and `aria-controls`.
- Opening the drawer moves focus inside it.
- Focus cannot leave the drawer while it is open.
- Closing restores focus to the element that opened it.
- `Escape` and a click on the backdrop close the drawer.
- Background content is inert and page scrolling is locked while the drawer is open.
- The drawer has dialog semantics and an accessible title.
- Navigation remains a semantic list of links.

### Solution

```jsx
// Header.js
import {
  useId,
  useState,
} from 'react';
import { Menu } from 'lucide-react';

import Drawer from './Drawer';
import styles from './Header.module.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] =
    useState(false);
  const drawerId = useId();

  return (
    <header className={styles.header}>
      <a href="/">Kaboom</a>

      <button
        aria-controls={drawerId}
        aria-expanded={isMenuOpen}
        aria-label="Open main navigation"
        className={styles.hamburgerButton}
        type="button"
        onClick={() => setIsMenuOpen(true)}
      >
        <Menu aria-hidden="true" />
      </button>

      {isMenuOpen && (
        <Drawer
          id={drawerId}
          onDismiss={() => setIsMenuOpen(false)}
        />
      )}
    </header>
  );
}

export default Header;
```

```jsx
// Drawer.js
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

import styles from './Drawer.module.css';

function Drawer({ id, onDismiss }) {
  const titleId = useId();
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
            aria-labelledby={titleId}
            aria-modal="true"
            className={styles.drawer}
            id={id}
            role="dialog"
          >
            <div className={styles.headingRow}>
              <h2 id={titleId}>Main navigation</h2>
              <button
                className={styles.closeButton}
                type="button"
                onClick={onDismiss}
              >
                <X aria-hidden="true" />
                <span>Close menu</span>
              </button>
            </div>

            <nav aria-label="Main">
              <ul className={styles.navigationList}>
                <li><a href="/">Home</a></li>
                <li><a href="/gallery">Gallery</a></li>
                <li>
                  <a href="/photographers">
                    Photographers
                  </a>
                </li>
                <li>
                  <a href="/submit">Submit work</a>
                </li>
              </ul>
            </nav>
          </section>
        </div>
      </RemoveScroll>
    </FocusLock>,
    portalRoot
  );
}

export default Drawer;
```

```css
/* Drawer.module.css */
.wrapper {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  justify-content: flex-end;
  background: hsl(220deg 20% 10% / 0.6);
}

.drawer {
  width: min(88vw, 360px);
  min-height: 100dvh;
  overflow-y: auto;
  background: white;
  color: hsl(220deg 20% 15%);
  padding: 24px;
  box-shadow: -16px 0 48px hsl(220deg 40% 2% / 0.3);
}

.headingRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.closeButton {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
}

.closeButton:focus-visible,
.navigationList a:focus-visible {
  outline: 3px solid hsl(220deg 90% 55%);
  outline-offset: 3px;
}

.navigationList {
  display: grid;
  gap: 12px;
  margin: 32px 0 0;
  padding: 0;
  list-style: none;
}

.navigationList a {
  display: block;
  padding: 12px;
}
```

`FocusLock` moves focus to the first interactive element—in this markup, the close button—and keeps keyboard focus inside. Depending on the product, focusing the first navigation link or a `tabIndex={-1}` heading may provide a better starting point.

Do not add `role="menu"` or `role="menuitem"` merely because the control is called a “hamburger menu”. Those roles imply a different interaction model, including arrow-key navigation. Ordinary site links belong in a labelled navigation landmark.
