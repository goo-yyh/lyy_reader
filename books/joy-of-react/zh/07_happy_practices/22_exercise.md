# 练习

## 把无障碍 Toast Shelf 放进 Portal

构建一个 `ToastShelf`，把视觉通知渲染到 `document.body` 之下，同时不移动键盘焦点。

### 验收标准

- 即使没有 toast，也始终挂载 `ToastShelf`，确保 live region 在添加消息之前就已存在。
- 只在组件挂载后选择 `document.body`，让组件能够安全地进行服务端渲染。
- 使用 `createPortal` 渲染通知架。
- 对普通状态消息使用持久存在的 polite live region。
- 把视觉列表与实时播报分开，避免移除 toast 时把它当作新内容播报。
- 每个 toast 都有稳定 key 和带标签的关闭按钮。
- 不要对常规确认消息使用 `aria-live="assertive"`。

## 解法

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

`role="status"` 适用于提示性信息，并且隐含 polite 行为。这里显式添加相关属性，便于检查预期的播报方式。只有重要且时间敏感的消息才应使用 `role="alert"` 或 assertive live region，也不要在用户来不及感知内容时自动移除它。更多信息参见 WAI 的 [`role="status"` 指南](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA22)和[警报模式](https://www.w3.org/WAI/ARIA/apg/patterns/alert/)。
