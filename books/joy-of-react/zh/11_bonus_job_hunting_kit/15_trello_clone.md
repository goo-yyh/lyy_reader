# 挑战：无障碍看板移动

构建一个双列任务看板。桌面指针用户可以把卡片拖到另一列，所有用户也都可以通过明确按钮移动卡片。卡片追加到目标列末尾。

## 验收标准

- 用带有稳定 ID 的 React 状态保存列和卡片。
- 移动卡片时不修改旧状态。
- 保持每张卡片恰好出现一次这一不变量。
- 支持桌面端原生拖放。
- 为键盘、触摸和辅助技术用户提供可见的上一列、下一列按钮。
- 播报成功移动。
- 拖到当前列和使用未知 ID 时保持不变。

仅靠原生拖放无法构成无障碍交互。按钮路径是核心要求的一部分，这与 [W3C 键盘可访问原则](https://www.w3.org/WAI/fundamentals/accessibility-principles/)一致。

## 提示

1. 添加事件处理器前，先编写纯 `moveCard` 函数。
2. 先找到来源列和目标列。如果任何一列不存在或二者相同，就返回原数组。
3. 在 `dragstart` 期间把卡片 ID 写入 `dataTransfer`，在 `drop` 时读取。

## 参考实现

```jsx
import * as React from 'react';

const INITIAL_COLUMNS = [
  {
    id: 'upcoming',
    title: 'Upcoming',
    cards: [
      { id: 'a', label: 'Audit keyboard navigation' },
      { id: 'b', label: 'Add loading state' },
    ],
  },
  {
    id: 'finished',
    title: 'Finished',
    cards: [
      { id: 'c', label: 'Write setup instructions' },
    ],
  },
];

function moveCard(columns, cardId, targetColumnId) {
  const sourceIndex = columns.findIndex((column) =>
    column.cards.some((card) => card.id === cardId)
  );
  const targetIndex = columns.findIndex(
    (column) => column.id === targetColumnId
  );

  if (
    sourceIndex === -1 ||
    targetIndex === -1 ||
    sourceIndex === targetIndex
  ) {
    return columns;
  }

  const card = columns[sourceIndex].cards.find(
    (item) => item.id === cardId
  );

  return columns.map((column, index) => {
    if (index === sourceIndex) {
      return {
        ...column,
        cards: column.cards.filter((item) => item.id !== cardId),
      };
    }

    if (index === targetIndex) {
      return {
        ...column,
        cards: [...column.cards, card],
      };
    }

    return column;
  });
}

function boardReducer(state, action) {
  if (action.type !== 'move') {
    return state;
  }

  const card = state.columns
    .flatMap((column) => column.cards)
    .find((item) => item.id === action.cardId);
  const target = state.columns.find(
    (column) => column.id === action.targetColumnId
  );
  const columns = moveCard(
    state.columns,
    action.cardId,
    action.targetColumnId
  );

  if (columns === state.columns) {
    return state;
  }

  return {
    columns,
    announcement: `Moved ${card.label} to ${target.title}`,
  };
}

function TaskBoard() {
  const [{ columns, announcement }, dispatch] = React.useReducer(
    boardReducer,
    {
      columns: INITIAL_COLUMNS,
      announcement: '',
    }
  );

  function handleMove(cardId, targetColumnId) {
    dispatch({
      type: 'move',
      cardId,
      targetColumnId,
    });
  }

  return (
    <main>
      <h1>Task board</h1>
      <p aria-live="polite">{announcement}</p>

      <div className="board">
        {columns.map((column, columnIndex) => (
          <section
            key={column.id}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              handleMove(
                event.dataTransfer.getData('text/plain'),
                column.id
              );
            }}
          >
            <h2>{column.title}</h2>
            <ul>
              {column.cards.map((card) => (
                <li
                  key={card.id}
                  draggable
                  onDragStart={(event) => {
                    event.dataTransfer.effectAllowed = 'move';
                    event.dataTransfer.setData(
                      'text/plain',
                      card.id
                    );
                  }}
                >
                  <span>{card.label}</span>
                  <div aria-label={`Move ${card.label}`}>
                    <button
                      type="button"
                      disabled={columnIndex === 0}
                      onClick={() =>
                        handleMove(
                          card.id,
                          columns[columnIndex - 1]?.id
                        )
                      }
                    >
                      Move left
                    </button>
                    <button
                      type="button"
                      disabled={columnIndex === columns.length - 1}
                      onClick={() =>
                        handleMove(
                          card.id,
                          columns[columnIndex + 1]?.id
                        )
                      }
                    >
                      Move right
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}

export { moveCard, boardReducer };
export default TaskBoard;
```

## 边界情况与测试

把 `moveCard` 当作纯函数测试：来源和目标数量分别增减一，所有 ID 仍然唯一，卡片顺序得以保留，无效移动返回同一引用。在界面中测试指针拖放、两个移动按钮、空列和快速重复激活。

这个简化看板不处理列内排序。生产级看板还需要持久化顺序、乐观更新失败恢复、移动后的焦点放置，以及经过设计的触摸交互。采用成熟的拖放库，可能比自行维护所有输入模式更安全。
