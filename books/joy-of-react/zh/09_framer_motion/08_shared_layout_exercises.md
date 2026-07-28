# 练习：完成部件处理器

构建一个双栏处理器。每个部件都有稳定身份，并能在收件箱与发件箱之间移动。

## 行为

- 点击部件后，把它移动到另一栏末尾。
- “Process next”把收件箱最后一个部件移动到发件箱末尾。
- “Revert first”把发件箱第一个部件移动到收件箱末尾。
- 来源栏为空时，批量控件不执行任何操作。
- 跨栏移动与栏内重排都使用布局动画。
- 同一页面可以出现多个处理器实例，而且布局身份不会混用。
- DOM 顺序与可见顺序一致。

## 状态模型

为每一栏保存有序 ID。一个状态对象可以保证移动是原子操作：

```jsx
const INITIAL_COLUMNS = {
  inbox: ['A1', 'B2', 'C3', 'D4', 'E5', 'F6'],
  outbox: [],
};
```

## 完整解答

```jsx
import { useId, useState } from 'react';
import { LayoutGroup, motion } from 'motion/react';
import styles from './WidgetProcessor.module.css';

const INITIAL_COLUMNS = {
  inbox: ['A1', 'B2', 'C3', 'D4', 'E5', 'F6'],
  outbox: [],
};

const SPRING = {
  type: 'spring',
  stiffness: 360,
  damping: 32,
};

export default function WidgetProcessor() {
  const groupId = useId();
  const [columns, setColumns] = useState(INITIAL_COLUMNS);

  function move(widgetId, from, to) {
    setColumns((current) => {
      if (!current[from].includes(widgetId)) {
        return current;
      }

      return {
        ...current,
        [from]: current[from].filter((id) => id !== widgetId),
        [to]: [
          ...current[to].filter((id) => id !== widgetId),
          widgetId,
        ],
      };
    });
  }

  function processNext() {
    const widgetId = columns.inbox.at(-1);

    if (widgetId) {
      move(widgetId, 'inbox', 'outbox');
    }
  }

  function revertFirst() {
    const widgetId = columns.outbox[0];

    if (widgetId) {
      move(widgetId, 'outbox', 'inbox');
    }
  }

  return (
    <LayoutGroup id={groupId}>
      <div className={styles.processor}>
        <WidgetColumn
          heading="Inbox"
          widgetIds={columns.inbox}
          onMove={(widgetId) =>
            move(widgetId, 'inbox', 'outbox')
          }
        />

        <div className={styles.actions}>
          <button
            type="button"
            disabled={columns.inbox.length === 0}
            onClick={processNext}
          >
            Process next
          </button>
          <button
            type="button"
            disabled={columns.outbox.length === 0}
            onClick={revertFirst}
          >
            Revert first
          </button>
        </div>

        <WidgetColumn
          heading="Outbox"
          widgetIds={columns.outbox}
          onMove={(widgetId) =>
            move(widgetId, 'outbox', 'inbox')
          }
        />
      </div>
    </LayoutGroup>
  );
}

function WidgetColumn({ heading, widgetIds, onMove }) {
  return (
    <section className={styles.column}>
      <h2>{heading}</h2>
      <div className={styles.grid}>
        {widgetIds.map((widgetId) => (
          <motion.button
            layout
            layoutId={`widget-${widgetId}`}
            key={widgetId}
            type="button"
            className={styles.widget}
            transition={SPRING}
            onClick={() => onMove(widgetId)}
            aria-label={`Move widget ${widgetId}`}
          >
            {widgetId}
          </motion.button>
        ))}
      </div>
    </section>
  );
}
```

```css
.processor {
  display: grid;
  grid-template-columns: minmax(12rem, 1fr) auto minmax(12rem, 1fr);
  gap: 1rem;
  align-items: center;
}

.column {
  min-height: 14rem;
  padding: 1rem;
  border: 1px solid hsl(220deg 15% 75%);
  border-radius: 1rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(4rem, 1fr));
  gap: 0.75rem;
}

.actions {
  display: grid;
  gap: 0.5rem;
}

.widget {
  min-height: 4rem;
}
```

## 为什么这种状态结构有效

`move` 函数是唯一会改变成员关系的操作。它在一次状态更新中从来源移除 ID，再追加到目标。每个调用方只收到它需要的较小能力，而不是原始状态设置器。

分组 ID 为局部布局 ID 创建命名空间。每个部件的数据 ID 继续作为 React 键与 `layoutId` 的稳定部分，因此 Motion 能连接正确节点。

## 验证

测试：

- 空栏控件。
- 快速交替移动。
- 执行批量移动后再点击单个项目。
- 并排渲染两个处理器。
- 每次移动后的 Tab 顺序。
- 减少动态效果模式。

只有在没有动画时，有序状态与无障碍交互仍然正确，动画才算正确。
