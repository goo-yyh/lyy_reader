# 正在转换我们的模式

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/10.01-leveraged-modal

视频摘要

在这个教训中,我们迁移一个应用 使用我们本土的 `Modal` 要使用的组件 `Dialog` 构成部分 [Headless UI](https://headlessui.com/v1/react/dialog) 图书馆。

该申请包括: `Header` 使用模式的组件,例如:

```jsx
function Header() {
  const [isModalOpen, toggleIsModalOpen] = useToggle(false);

  return (
    <header>
      {isModalOpen && (
        <Modal
          title="Log in"
          handleDismiss={() => toggleIsModalOpen(false)}
        >
          <LoginForm />
        </Modal>
      )}
      <button onClick={toggleIsModalOpen}>
        Log in
      </button>
    </header>
  );
}
```

这个沙盒是带着 `Modal` 我们建造的部分 [in a previous lesson](https://courses.joshwcomeau.com/joy-of-react/04-component-design/09-modals)我们的目标是更新本部分,以便使用 `Dialog` 组件来自无头UI。

我们可以从文件中找到一个实例,作为参考:

```jsx
import { useState } from 'react'
import { Dialog } from '@headlessui/react'

function MyDialog() {
  let [isOpen, setIsOpen] = useState(true)

  return (
    <Dialog open={isOpen} onClose={() => setIsOpen(false)}>
      <Dialog.Panel>
        <Dialog.Title>Deactivate account</Dialog.Title>
        <Dialog.Description>
          This will permanently deactivate your account
        </Dialog.Description>

        <p>
          Are you sure you want to deactivate your account? All of your data
          will be permanently removed. This action cannot be undone.
        </p>

        <button onClick={() => setIsOpen(false)}>Deactivate</button>
        <button onClick={() => setIsOpen(false)}>Cancel</button>
      </Dialog.Panel>
    </Dialog>
  )
}
```

`Dialog` 是包装组件, `Dialog.Panel` 是包含内容的框本身。 `Dialog.Title` 用于模式的名称, `Dialog.Description` 持有可选描述。 这些组件使用 [Compound Components](https://courses.joshwcomeau.com/joy-of-react/04-component-design/06-compound-components) 我们之前学到的规律

那个 `Dialog` 组件接受 `open` 道具,这是我们的东西 `Modal` 目前不支持。 我们一直使用有条件渲染来显示/隐藏模式,但第三方Modal组件通常会有一个控制这个模式的道具.

我们 *could* 通过锁定 `open` 向 `true`如果这些要素被提出,我们 *know* 模式必须打开! 但我觉得这看起来很奇怪 需要太多的解释:

```jsx
<Dialog open={true}>
```

相反,我们将增加一个 `isOpen` 我们的道具 `Modal` 组件。

内部 `Modal`,我们将使用这些不同的对话框元素, 把它们与我们的组件。 我们留下这个:

```jsx
function Modal({
  title,
  description,
  isOpen,
  handleDismiss,
  children,
}) {
  return (
    <Dialog open={isOpen} onClose={handleDismiss}>
      <Dialog.Panel>
        <Dialog.Title>{title}</Dialog.Title>
        {description && (
          <Dialog.Description>
            {description}
          </Dialog.Description>
        )}
        {children}
      </Dialog.Panel>
    </Dialog>
  );
}
```

如果我们测试出来,我们会看到点击"Log in"按钮 *does* 在页面中添加一个登录表单,但似乎不是在模式中. 它不是浮在内容之上,而是坐落在下面!

**This is why Headless UI is considered an “unstyled” component library.** 不是随身携带的 *any* CSS离开盒子! 连批判的风格,比如设置 `position: fixed` 将它浮在内容之上。

我们可以通过增加 CSS 我们已经使用过:

```jsx
function Modal({
  title,
  description,
  isOpen,
  handleDismiss,
  children,
}) {
  return (
    <Dialog
      className={styles.wrapper}
      open={isOpen}
      onClose={handleDismiss}
    >
      <div
        className={styles.backdrop}
        onClick={handleDismiss}
      />
      <Dialog.Panel className={styles.dialog}>
        <Dialog.Title>{title}</Dialog.Title>
        {description && (
          <Dialog.Description>
            {description}
          </Dialog.Description>
        )}
        {children}
      </Dialog.Panel>
    </Dialog>
  );
}
```

我们加了课 `Dialog` 和 `Dialog.Panel`而且,我们必须把“后退”元素带过来,因为没有头 UI的对话框没有默认带一个.

最后,我们需要增加关闭按钮:

```jsx
<button
  className={styles.closeBtn}
  onClick={handleDismiss}
>
  <Close />
  <VisuallyHidden>Dismiss modal</VisuallyHidden>
</button>
```

因此,我们模式的迁移是完全的!

**Why do we still have a Modal component?** 我们能不能用一下 `Dialog` 我们从无头UI直接得到,当我们需要一个模式(例如: `Header`)?

我们 *can*但它会是一个可怕的工作。 我们已经定制了很多模式, 我们的定制风格,背景,关闭按钮。

还有两个原因值得我们自己 围绕第三方图书馆组件的包装:

1. 我们可以选择一个一致的道具API. 在更大的应用中,我们可能使用来自7个不同库和软件包的组件,它们都有自己的名字用于常见的道具,比如:
  
  打开
  
  和
  
  关机
  
  。如果我们创建自己的包装, 我们对接口有完全的控制, 我们可以确保它的一致性。
2. 我们可能会决定,以后, 迁移到一个
  
  不同
  
  第三方组件。 这样,我们只需要更改一个文件。 我们不需要对每一个有模式的组件进行一系列的修改.

> 视频跳过 。

> 使用无头 UI v1 构建
>
> 在以上视频中,我使用无头UI v1.7.3. 自拍摄这段视频以来,无头UI已经发布了他们的2.0版本,其中包括几个破碎的更改.
>
> 以下游乐场仍使用1.7.3, 你可以检查 [older version of their docs](https://headlessui.com/v1/react/dialog) 请尝试以下代码。

下面是视频的起始代码, 与我们最初本土模式的实施:

```html
import React from 'react';
import { X as Close } from 'react-feather';
import FocusLock from 'react-focus-lock';
import { RemoveScroll } from 'react-remove-scroll';

import VisuallyHidden from './VisuallyHidden'
import styles from './Modal.module.css';

function Modal({ title, handleDismiss, children }) {
  React.useEffect(() => {
    function handleKeyDown(event) {
      if (event.code === 'Escape') {
        handleDismiss();
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleDismiss]);
  
  return (
    <FocusLock returnFocus={true}>
      <RemoveScroll>
        <div className={styles.wrapper}>
          <div
            className={styles.backdrop}
            onClick={handleDismiss}
          />
          <div
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-label={title}
          >
            <button
              className={styles.closeBtn}
              onClick={handleDismiss}
            >
              <Close />
              <VisuallyHidden>
                Dismiss modal
              </VisuallyHidden>
            </button>

            <h2>{title}</h2>

            {children}
          </div>
        </div>
      </RemoveScroll>
    </FocusLock>
  );
}

export default Modal;
```

...这里是 *converted* 代码,使用无头 UI 库:

```html
import React from 'react';
import { X as Close } from 'react-feather';
import { Dialog } from '@headlessui/react';

import VisuallyHidden from './VisuallyHidden';
import styles from './Modal.module.css';

function Modal({
  title,
  description,
  isOpen,
  handleDismiss,
  children,
}) {
  return (
    <Dialog
      className={styles.wrapper}
      open={isOpen}
      onClose={handleDismiss}
    >
      <div
        className={styles.backdrop}
        onClick={handleDismiss}
      />
      <Dialog.Panel className={styles.dialog}>
        <button
          className={styles.closeBtn}
          onClick={handleDismiss}
        >
          <Close />
          <VisuallyHidden>Dismiss modal</VisuallyHidden>
        </button>

        <Dialog.Title>{title}</Dialog.Title>
        {description && (
          <Dialog.Description>
            {description}
          </Dialog.Description>
        )}
        {children}
      </Dialog.Panel>
    </Dialog>
  );
}

export default Modal;
```
