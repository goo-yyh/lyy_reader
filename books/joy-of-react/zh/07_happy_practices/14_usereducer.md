# `useReducer`

`useState` 和 `useReducer` 都适合管理组件局部状态。对于彼此独立且更新简单的状态，`useState` 通常最清晰。当多个事件会更新一组相关状态，而且集中查看状态转换规则更容易理解时，`useReducer` 就很有价值。

Reducer 模式把两个概念分开：

1. **action** 描述发生了什么；
2. **reducer** 根据当前状态和 action 计算下一个状态。

当前 React API 如下：

```jsx
const [state, dispatch] = useReducer(
  reducer,
  initialArg,
  optionalInitializer
);
```

调用 `dispatch(action)` 会请求 React 执行 `reducer(currentState, action)`。返回值会成为未来一次渲染中的状态。

## 完整的待办 reducer

```jsx
import {
  useReducer,
  useState,
} from 'react';

function todoReducer(todos, action) {
  switch (action.type) {
    case 'todo_added': {
      return [
        ...todos,
        {
          id: action.id,
          text: action.text,
          isCompleted: false,
        },
      ];
    }

    case 'todo_toggled': {
      return todos.map((todo) => {
        if (todo.id !== action.id) {
          return todo;
        }

        return {
          ...todo,
          isCompleted: !todo.isCompleted,
        };
      });
    }

    case 'todo_deleted': {
      return todos.filter(
        (todo) => todo.id !== action.id
      );
    }
  }

  throw new Error(
    `Unknown action: ${action.type}`
  );
}

function TodoApp() {
  const [todos, dispatch] = useReducer(
    todoReducer,
    []
  );
  const [draft, setDraft] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    const text = draft.trim();

    if (text === '') {
      return;
    }

    dispatch({
      type: 'todo_added',
      id: crypto.randomUUID(),
      text,
    });
    setDraft('');
  }

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <label>
          New todo
          <input
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
            }}
          />
        </label>
        <button type="submit">Add</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <button
              aria-pressed={todo.isCompleted}
              type="button"
              onClick={() => {
                dispatch({
                  type: 'todo_toggled',
                  id: todo.id,
                });
              }}
            >
              {todo.text}
            </button>
            <button
              type="button"
              onClick={() => {
                dispatch({
                  type: 'todo_deleted',
                  id: todo.id,
                });
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default TodoApp;
```

Action 名称描述交互，而不是 setter 操作。每个 action 只携带 reducer 所需的信息。生成的 ID 被放进 action，因为生成 ID 并不是纯操作。

`dispatch` 的引用是稳定的。与状态 setter 一样，它会安排下一次渲染，但不会改变当前事件处理函数中已经存在的 `todos` 变量。

## Reducer 必须是纯函数

Reducer 必须：

- 对同一组状态和 action 始终返回相同输出；
- 避免请求、日志、存储写入或分析上报等副作用；
- 不修改现有状态中的对象和数组；
- 为每个受支持的 action 返回有效的下一状态。

下面这个 reducer 不是纯函数：

```js
function todoReducer(todos, action) {
  if (action.type === 'todo_added') {
    return [
      ...todos,
      {
        id: crypto.randomUUID(),
        text: action.text,
      },
    ];
  }

  return todos;
}
```

使用完全相同的输入调用两次，会得到不同的 ID。应该在事件处理函数中生成 ID，并把它放到 action 上：

```js
dispatch({
  type: 'todo_added',
  id: crypto.randomUUID(),
  text,
});
```

在开发环境的 Strict Mode 中，React 会调用 reducer 和初始化函数两次，并忽略其中一次结果。这样可以暴露意外修改和其他非纯行为。正确的 reducer 无论被 React 计算多少次，行为都应该相同。

## 初始化函数与测试

如果初始状态的计算成本较高，可以把初始化函数作为第三个参数传入：

```jsx
function createInitialTodos(savedTodos) {
  return savedTodos.map((todo) => ({
    ...todo,
    isCompleted: Boolean(todo.isCompleted),
  }));
}

const [todos, dispatch] = useReducer(
  todoReducer,
  savedTodos,
  createInitialTodos
);
```

Reducer 是普通函数，因此无需渲染组件就能测试它的转换规则：

```js
const nextTodos = todoReducer(
  [],
  {
    type: 'todo_added',
    id: 'todo-1',
    text: 'Review the reducer',
  }
);

console.assert(nextTodos.length === 1);
console.assert(nextTodos[0].id === 'todo-1');
```

`useReducer` 并不会天然比 `useState` 更快，也不是每个多字段对象的必需方案。只有当命名 action 和集中式状态转换能让状态模型更清晰时，才应该选择它。更多内容参见 React 官方的 [`useReducer` 参考文档](https://react.dev/reference/react/useReducer)和[将状态逻辑提取到 reducer 中](https://react.dev/learn/extracting-state-logic-into-a-reducer)。
