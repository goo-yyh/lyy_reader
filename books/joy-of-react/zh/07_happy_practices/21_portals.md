# Portal

Portal 可以把 React 子节点渲染到 DOM 中的另一个位置：

```jsx
import { createPortal } from 'react-dom';

createPortal(children, domNode);
```

它适用于对话框、弹出框、工具提示和通知等界面层。这些元素可能需要摆脱设置了 `overflow: hidden` 的祖先、变换创建的包含块，或者不便使用的层叠上下文。

## DOM 位置与 React 归属

Portal 只改变物理 DOM 位置。Portal 内容在原始 React 树中仍然是子节点：

- 它会接收 React 祖先提供的 Context；
- 它的生命周期仍属于同一个 React 根节点；
- 事件沿 React 树冒泡，而不是沿新的 DOM 祖先冒泡。

例如，单击 Portal 中的按钮也会调用 React 祖先的点击处理函数：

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

如果不需要这种传播行为，应明确调用 `stopPropagation`，或把 Portal 移到 React 树中更高的位置。不要假设 DOM 祖先关系会阻止 React 事件。

## 一个兼容 SSR 的 Portal 包装组件

服务端渲染期间不存在 `document`。下面的包装组件会等到组件在浏览器中挂载后再选择目标：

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

下面是一个使用该包装组件的完整非模态通知：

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

纯客户端应用可以直接把内容 Portal 到 `document.body`。如果应用需要可预测的样式或层级边界，也可以使用 `<div id="layers"></div>` 之类的专用容器。目标节点必须已经存在，切换到另一个目标会重新创建 Portal 内容。

## Portal 不会提供什么

Portal 不会添加对话框语义、约束焦点、恢复焦点、让背景不可交互、锁定滚动或处理 `Escape`。它只负责改变 DOM 位置。

对于模态对话框，应正确使用原生 `<dialog>` 元素，或选择仍在维护的无障碍对话框基础组件。如果要手动构建，请遵循 [WAI-ARIA 模态对话框模式](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)。官方 [`createPortal` 参考文档](https://react.dev/reference/react-dom/createPortal)介绍了 API 和事件行为。
