# 改造模态对话框

上一节手动实现的模态对话框提供了一个很好用的应用层 API：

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

我们可以保留这个 API，同时把底层实现替换为当前版本的 [Headless UI Dialog](https://headlessui.com/react/dialog)。

Headless UI v2 使用多个部分组合对话框：

```jsx
import {
  Description,
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react';
```

- `Dialog` 控制打开状态和关闭行为。
- `DialogBackdrop` 渲染视觉遮罩。
- `DialogPanel` 标记可交互面板。单击面板外部会调用 `onClose`。
- `DialogTitle` 提供无障碍名称。
- `Description` 提供可选的无障碍描述。

这些都是无样式基础组件。Headless UI 会处理对话框语义、Escape 键、点击外部、焦点约束、焦点恢复、背景不可交互状态、滚动锁定和 Portal 渲染；应用仍需要负责视觉设计和有意义的标签。

## 完整的应用用法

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

这个包装组件仍然是受控的：调用方持有 `isOpen`，Headless UI 则通过 `onClose` 报告关闭请求。

## 完整的 `Modal` 包装组件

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

Headless UI 会自动在 Portal 中渲染对话框。这样，固定定位的遮罩就能摆脱组件原始 DOM 位置中的裁切和层叠上下文。

默认情况下，Headless UI 会聚焦对话框本身，并把后续的 Tab 导航约束在对话框内部。如果某个特定控件应该获得初始焦点，可以给 Headless UI 控件添加 `autoFocus`，或给其他可聚焦元素添加 `data-autofocus`。应根据任务选择焦点目标；在破坏性确认操作中，通常应该优先聚焦破坏性最小的操作。

## 为什么还要保留应用自己的包装组件？

如果在每个调用位置直接使用 `Dialog`，就会反复编写样式、关闭按钮标记、标签和布局。由应用维护的 `Modal` 包装组件可以提供：

1. 一致的 prop API，例如 `isOpen`、`onDismiss`、`title` 和 `description`。
2. 一个集中执行视觉设计和无障碍默认值的位置。
3. 当底层基础组件未来发生变化时，一个明确的迁移边界。

包装组件应该足够轻薄，让调用方仍然能够提供真正的对话框内容，并选择适合当前任务的操作。它应该统一共享行为，而不是隐藏底层基础组件的每一项能力。

> 版本说明
>
> Headless UI v1 示例使用 `Dialog.Panel`、`Dialog.Title` 和 `Dialog.Description` 等 API。当前 v2 代码使用上面展示的独立导出：`DialogPanel`、`DialogTitle` 和 `Description`。使用示例时，应确认它与项目安装的主版本一致。
