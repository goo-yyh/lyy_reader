# React Portal 与浏览器顶层

React Portal 会把子内容渲染到常规 DOM 父元素之外的节点中，同时让它们仍属于原来的 React 树。

这句话包含了最重要的边界：

- **DOM 放置位置会改变。**
- React 上下文、状态归属和事件传播仍沿 React 树工作。
- Portal **不会**自动突破 CSS 裁剪或层叠。
- Portal **不会**自动把内容放入浏览器顶层。

## 最小 Portal

先在文档外壳中提供一个稳定目标，让它位于应用根节点之外：

```html
<body>
  <div id="app"></div>
  <div id="overlay-root"></div>
</body>
```

然后把内容渲染进去：

```jsx
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export function Overlay({ children }) {
  const [target, setTarget] = useState(null);

  useEffect(() => {
    setTarget(document.getElementById('overlay-root'));
  }, []);

  if (!target) {
    return null;
  }

  return createPortal(
    <div className="overlay-layer">
      {children}
    </div>,
    target
  );
}
```

在 effect 中查找目标，可以避免服务端渲染期间读取 `document`。调用 `createPortal` 时目标必须已经存在；如果换成另一个目标节点，Portal 内容会被重新创建。

## CSS 会怎样计算

Portal 放置完成后，CSS 使用的是**实际 DOM 祖先关系**。如果 `#overlay-root` 位于带有 `overflow: hidden`、transform 或低层级上下文的卡片之外，Portal 节点不再是该卡片的 CSS 后代，那些祖先也就不再约束它。

因此，下面这种结构可以解决某些裁剪与层叠问题：

```text
body
├── #app
│   └── .clipped-card
│       └── React component that requests an overlay
└── #overlay-root
    └── physical DOM node created by the portal
```

但结果完全取决于目标位置：

```text
.clipped-panel
└── #overlay-root
    └── portaled tooltip
```

在第二种结构中，tooltip 仍然是 `.clipped-panel` 的后代；Portal 什么也没有“逃出去”。目标还可能位于另一个层叠上下文或包含块内部。因此，只知道“使用了 Portal”不足以预测 CSS 行为。

即使目标直接位于 `<body>` 下，它仍受文档剩余 CSS 与 viewport 约束。应检查最终渲染出的 DOM 及其祖先。

## React 事件仍沿 React 树传播

Portal 内容产生的事件会经过 React 祖先冒泡，而不是按照实际 DOM 祖先关系冒泡：

```jsx
function Card() {
  function handleCardClick() {
    console.log('React ancestor received the click');
  }

  return (
    <article onClick={handleCardClick}>
      <Overlay>
        <button type="button">
          Portaled button
        </button>
      </Overlay>
    </article>
  );
}
```

即使按钮在物理 DOM 中位于 `<article>` 外部，点击它仍可能调用 `handleCardClick`。如果这不是预期行为，应在合适的界面边界停止传播，或移动处理器。原生 DOM 事件路径与 React 的逻辑组件路径相关，但并不相同。

上下文也仍然可用：

```jsx
<ThemeProvider value="dark">
  <Overlay>
    <ThemedMenu />
  </Overlay>
</ThemeProvider>
```

`ThemedMenu` 仍能读取 `ThemeProvider`，因为 Portal 依旧属于这个 React 子树。

## Portal 不会生成无障碍覆盖层

移动节点不会自动提供：

- 对话框或菜单角色；
- 无障碍名称；
- 初始焦点与焦点恢复；
- 模态场景所需的焦点约束；
- Escape 键或外部点击行为；
- 背景 inert 状态；
- 碰撞检测和 viewport 感知定位。

应使用经过充分测试的无障碍组件，或按正确交互模式自行实现。Portal 是渲染原语，不是对话框、tooltip 或菜单原语。

## 浏览器顶层是另一种机制

浏览器维护一个位于普通文档层叠上下文之上的**顶层**。通过 `showModal()` 打开的模态 `<dialog>` 和打开的 popover 会被提升到这里，不会受普通祖先 `z-index` 或 `overflow` 裁剪限制。

React 组件无需 Portal 也能使用原生 dialog：

```jsx
import { useEffect, useRef } from 'react';

export function ModalDialog({ open, onClose, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog ref={dialogRef} onClose={onClose}>
      {children}
      <form method="dialog">
        <button type="submit">Close</button>
      </form>
    </dialog>
  );
}
```

当该模态对话框位于最上方时，`showModal()` 还会让文档其余部分变为 inert。焦点行为和命名仍需谨慎处理，但这个原语提供了通用 Portal `<div>` 没有的语义与模态能力。

对于非模态展开内容，Popover API 可以声明式使用：

```html
<button popovertarget="filters">Filters</button>

<section id="filters" popover aria-label="Filters">
  <label>
    Status
    <select>
      <option>Open</option>
      <option>Closed</option>
    </select>
  </label>
</section>
```

应根据行为选择：

| 需求 | 合适的原语 |
| --- | --- |
| 把 React 内容渲染到另一个由 DOM 管理的区域 | `createPortal` |
| 把组件移出有问题的 CSS 祖先 | Portal 到该祖先之外的目标 |
| 模态语义、模态行为和顶层放置 | `<dialog>.showModal()` |
| 带轻触关闭行为的非模态顶层展开内容 | Popover API |

应结合阅读官方 [React `createPortal` 参考](https://react.dev/reference/react-dom/createPortal)与浏览器的[顶层模型](https://developer.mozilla.org/en-US/docs/Glossary/Top_layer)；它们解决的是不同问题。
