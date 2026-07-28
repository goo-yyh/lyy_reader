# 练习

## 无障碍汉堡导航

在小屏幕上，汉堡按钮通常用于打开导航抽屉。虽然它在视觉上很像菜单，但网站导航抽屉通常不是 ARIA `menu`：它包含普通导航链接，而不是需要遵循菜单键盘行为的应用命令。

把抽屉实现为一个包含带标签 `<nav>` 的模态对话框。

### 验收标准

- 触发器必须是真实的按钮，并具有无障碍名称、`aria-expanded` 和 `aria-controls`。
- 打开抽屉时，焦点会移入其中。
- 抽屉打开期间，焦点不能离开抽屉。
- 关闭后，焦点会返回打开抽屉的元素。
- 按下 `Escape` 或单击背景遮罩都会关闭抽屉。
- 抽屉打开期间，背景内容不可交互，页面滚动被锁定。
- 抽屉具有对话框语义和无障碍标题。
- 导航保持由链接组成的语义化列表。

### 解法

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

`FocusLock` 会把焦点移到第一个可交互元素——在这份标记中就是关闭按钮——并让键盘焦点始终停留在抽屉内部。根据产品需求，把焦点放到第一个导航链接或设置了 `tabIndex={-1}` 的标题上，也可能是更合适的起点。

不要因为这个控件被称为“汉堡菜单”，就随意添加 `role="menu"` 或 `role="menuitem"`。这些角色意味着不同的交互模型，其中包括方向键导航。普通网站链接应该放在带标签的导航地标中。
