# 挑战：待办事项状态与 Reducer

把一个简单表单改造成小型待办应用。重点不是视觉样式，而是可预测的状态转换和可用的表单控件。

## 验收标准

- 提交非空文本时添加一个未完成事项，并清空输入框。
- 忽略空文本和只含空白的文本。
- 每个事项都有稳定且唯一的 ID。
- 每个事项使用原生复选框控制完成状态。
- 每个事项都可以删除。
- reducer 是纯函数，遇到未知 action 时返回现有状态。
- 标签和按钮具有容易理解的无障碍名称。

## 提示

1. 把尚未提交的输入文本放在组件状态中，把已提交事项放在 reducer 状态中。
2. 在 dispatch 前生成 ID，让 reducer 保持确定性。
3. 把 `add`、`toggle` 和 `remove` 实现成三个独立转换。

## 参考实现

```jsx
import * as React from 'react';

function todoReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const label = action.label.trim();

      if (label === '') {
        return state;
      }

      return [
        ...state,
        {
          id: action.id,
          label,
          completed: false,
        },
      ];
    }

    case 'toggle':
      return state.map((todo) =>
        todo.id === action.id
          ? { ...todo, completed: !todo.completed }
          : todo
      );

    case 'remove':
      return state.filter((todo) => todo.id !== action.id);

    default:
      return state;
  }
}

function TodoApp() {
  const [draft, setDraft] = React.useState('');
  const [todos, dispatch] = React.useReducer(todoReducer, []);
  const nextId = React.useRef(0);

  function handleSubmit(event) {
    event.preventDefault();

    if (draft.trim() === '') {
      return;
    }

    nextId.current += 1;
    dispatch({
      type: 'add',
      id: `todo-${nextId.current}`,
      label: draft,
    });
    setDraft('');
  }

  return (
    <main>
      <h1>Todo list</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="new-todo">What needs to be done?</label>
        <input
          id="new-todo"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button>Add todo</button>
      </form>

      {todos.length === 0 ? (
        <p>No todos yet.</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <input
                id={todo.id}
                type="checkbox"
                checked={todo.completed}
                onChange={() =>
                  dispatch({ type: 'toggle', id: todo.id })
                }
              />
              <label htmlFor={todo.id}>{todo.label}</label>
              <button
                type="button"
                onClick={() =>
                  dispatch({ type: 'remove', id: todo.id })
                }
              >
                Remove {todo.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export { todoReducer };
export default TodoApp;
```

## 边界情况与测试

先独立测试 reducer：添加时会去掉首尾空白，切换状态不会改变其他对象，删除未知 ID 后内容等价，未知 action 返回同一个数组引用。在界面中用 Enter 提交，添加两个同名事项，再只切换其中一个，确认稳定 ID 能让二者状态保持独立。

本地计数器足以支持一次挂载的演示。持久化或协作数据需要由数据层分配 ID，并设计失败、乐观更新和冲突处理策略。
