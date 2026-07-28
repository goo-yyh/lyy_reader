# 协调分组与存在状态

当多个独立组件会改变彼此几何形状，或元素会进入、离开集合时，布局动画会更复杂。`LayoutGroup` 与 `AnimatePresence` 用于协调这些情况。

## 在容器之间移动稳定对象

假设有一个包含收件箱与发件箱的处理器。每个部件都需要持久 ID：

```jsx
const WIDGETS = [
  { id: 'alpha', label: 'Alpha' },
  { id: 'bravo', label: 'Bravo' },
  { id: 'charlie', label: 'Charlie' },
  { id: 'delta', label: 'Delta' },
];
```

在任一容器渲染同一个部件身份，就能创建共享过渡：

```jsx
import { useId, useState } from 'react';
import { LayoutGroup, motion } from 'motion/react';

export default function WidgetProcessor() {
  const groupId = useId();
  const [processedIds, setProcessedIds] = useState([]);

  const unprocessed = WIDGETS.filter(
    (widget) => !processedIds.includes(widget.id)
  );
  const processed = processedIds.map((id) =>
    WIDGETS.find((widget) => widget.id === id)
  );

  function toggle(widgetId) {
    setProcessedIds((current) =>
      current.includes(widgetId)
        ? current.filter((id) => id !== widgetId)
        : [...current, widgetId]
    );
  }

  return (
    <LayoutGroup id={groupId}>
      <WidgetColumn
        heading="Inbox"
        widgets={unprocessed}
        onToggle={toggle}
      />
      <WidgetColumn
        heading="Outbox"
        widgets={processed}
        onToggle={toggle}
      />
    </LayoutGroup>
  );
}

function WidgetColumn({ heading, widgets, onToggle }) {
  return (
    <section>
      <h2>{heading}</h2>
      <div className="widget-grid">
        {widgets.map((widget) => (
          <motion.button
            layout
            layoutId={`widget-${widget.id}`}
            key={widget.id}
            type="button"
            onClick={() => onToggle(widget.id)}
          >
            {widget.label}
          </motion.button>
        ))}
      </div>
    </section>
  );
}
```

对象在移动时，数据 ID、React 键与 Motion 布局 ID 都保持稳定。两个容器会渲染不同 DOM 节点，但 Motion 会把它们视为一个跨容器移动的视觉部件。

`LayoutGroup` 有两个作用：

- 当一个组件重新渲染会影响另一个组件时，让相关布局组件协调测量。
- 通过自身 `id` 为后代 `layoutId` 创建命名空间，避免另一个处理器实例干扰。

## 重排属于业务状态

动画应反映排序逻辑，而不是创造排序逻辑。如果已经处理的部件应位于发件箱末尾，就应更新状态数组，让它真实地位于最后。Motion 再为结果重排添加动画。

不要只通过变换排序。DOM 顺序必须与视觉顺序一致，才能保证键盘导航、屏幕阅读器、复制与后续状态更新正确。

## 用 `AnimatePresence` 动画移除

React 通常会立即移除已删除元素。`AnimatePresence` 会保留退出节点，直到它的 `exit` 动画完成：

```jsx
import { AnimatePresence, motion } from 'motion/react';

function NotificationList({ notifications }) {
  return (
    <motion.ul layout style={{ position: 'relative' }}>
      <AnimatePresence initial={false} mode="popLayout">
        {notifications.map((notification) => (
          <motion.li
            layout
            key={notification.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
          >
            {notification.message}
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}
```

`mode="popLayout"` 会立即把退出元素移出文档流，因此剩余元素可以移动到新布局，同时旧元素在原位淡出。被弹出的元素使用绝对定位，所以父元素需要设置非静态定位。

## 存在模式

`AnimatePresence` 支持：

- `"sync"`：进入与退出动画同时开始。
- `"wait"`：进入子元素等待退出子元素完成，而且一次只支持一个子元素。
- `"popLayout"`：退出子元素离开文档流，让兄弟元素立即重新布局。

应根据布局语义选择模式。每次只交换一个步骤的向导可以使用 `wait`；可移除列表通常适合 `popLayout`；彼此独立的浮层可以使用默认的 `sync`。

如果自定义组件是 `popLayout` 模式下 `AnimatePresence` 的直接子元素，它必须把收到的 ref 转发给 Motion 应当从布局中弹出的 DOM 节点。

## 中断

Motion 弹簧可以在移动期间重新指向目标，但快速状态变化仍然需要一致的业务规则：

- 相同服务器修改等待期间，应禁用重复修改控件。
- 每个中间状态都有效时，可以允许本地可逆交互。
- 绝不能只为了等动画完成，而拖延状态正确性。

动画被中断后，应收敛到最新状态。必须测试快速输入，而不只是每次缓慢点击一下。

完整 API 见 [`LayoutGroup`](https://motion.dev/docs/react-layout-group) 与 [`AnimatePresence`](https://motion.dev/docs/react-animate-presence)。
