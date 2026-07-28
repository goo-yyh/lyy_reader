# 模态对话框

模态对话框会把一项需要专注处理的任务放到当前页面上方，并暂时阻止用户操作界面的其他部分。

它的视觉层很直观：一个铺满屏幕的遮罩和一个居中的面板。真正复杂的是交互契约。模态对话框必须同时服务键盘、屏幕阅读器、触摸和指针设备用户。

根据 [WAI-ARIA 模态对话框模式](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)，模态对话框应该：

- 打开时把焦点移入对话框；
- 让 `Tab` 和 `Shift + Tab` 始终在对话框内循环；
- 在用户按下 `Escape` 时关闭；
- 关闭后把焦点还给触发元素，或另一个符合操作逻辑的元素；
- 让页面其余部分处于不可交互状态；
- 提供 `role="dialog"`、`aria-modal="true"` 和无障碍名称；
- 包含一个可见的关闭按钮。

指针设备用户通常还会期待背景遮罩、可选的点击外部关闭行为，以及对背景页面滚动的禁用。

## 为什么需要 Portal

如果模态对话框渲染在任意布局容器内部，它可能被 `overflow` 裁切，也可能受变换生成的层叠上下文或局部 `z-index` 影响。`createPortal` 可以把对话框的 DOM 放到 `document.body` 之下，同时让它仍处于原来的 React 树中。

Context 可以穿过 Portal 正常工作，事件也会按照 React 树而不是物理 DOM 树冒泡。详情参见官方 [`createPortal` 参考文档](https://react.dev/reference/react-dom/createPortal)。

## 一个完整的学习实现

下面的实现使用：

- `createPortal` 控制 DOM 放置位置；
- `react-focus-lock` 约束焦点并设置初始焦点；
- `react-remove-scroll` 锁定滚动；
- 原生 `inert` 属性禁用应用根节点；
- 明确的对话框语义和标签。

安装依赖：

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

关闭按钮是第一个可交互元素，因此 `FocusLock` 会在对话框挂载时聚焦它。对于确认对话框，初始焦点可能更适合放在破坏性最小的操作上。对于较长且结构复杂的内容，可以聚焦对话框标题，或聚焦一个设置了 `tabIndex={-1}` 的容器，让用户从开头开始阅读。

点击外部的处理函数只会在 wrapper 本身被点击时关闭对话框。对话框内部的点击也会冒泡到 wrapper，但此时 `event.target !== event.currentTarget`，因此不会关闭。

## 生产环境建议

这个实现有助于理解模态对话框的各项职责，但对话框行为涉及许多浏览器和辅助技术的边缘情况。在生产项目中，优先考虑原生 HTML [`<dialog>` 技术](https://www.w3.org/WAI/WCAG22/Techniques/html/H102)，或使用仍在维护的无障碍基础组件。

无样式对话框库可以处理 Portal、焦点、背景不可交互状态、点击外部、Escape 键和滚动锁定，同时把视觉设计留给应用。接下来的几节会比较当前可用的方案，并把这个 API 迁移到其中一种方案上。
