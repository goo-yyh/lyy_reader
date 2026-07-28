# 练习

## 使用能力明确的 props 构建待办列表

设想一个包含三种状态操作的待办应用：

1. 添加待办事项；
2. 在未完成和已完成之间切换；
3. 删除待办事项。

第一个版本把原始的 `setTodos` 函数交给了子组件：

```jsx
import { useState } from 'react';

import CreateNewTodo from './CreateNewTodo';
import TodoList from './TodoList';

function App() {
  const [todos, setTodos] = useState([]);

  return (
    <main>
      <TodoList
        todos={todos}
        setTodos={setTodos}
      />
      <CreateNewTodo setTodos={setTodos} />
    </main>
  );
}

export default App;
```

这个 API 允许两个子组件以任何方式替换整个列表。请重构它，让每个子组件只接收完成自身任务所需的操作。

### 验收标准

- `CreateNewTodo` 只能请求添加待办事项。
- `TodoList` 只能请求切换或删除待办事项。
- 状态更新使用函数式 updater，确保同一事件中的多次更新都基于最新状态。
- 拒绝空字符串或仅含空白字符的待办事项。
- 切换按钮暴露自身按下状态，仅含图标的删除按钮具有无障碍名称。
- ID 在事件处理层创建，而不是在渲染期间创建。

## 解法

应用负责管理业务操作，并向子组件传递职责狭窄的回调：

```jsx
// App.js
import { useState } from 'react';

import CreateNewTodo from './CreateNewTodo';
import TodoList from './TodoList';

function App() {
  const [todos, setTodos] = useState([]);

  function addTodo(text) {
    setTodos((currentTodos) => [
      ...currentTodos,
      {
        id: crypto.randomUUID(),
        text,
        isCompleted: false,
      },
    ]);
  }

  function toggleTodo(id) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) => {
        if (todo.id !== id) {
          return todo;
        }

        return {
          ...todo,
          isCompleted: !todo.isCompleted,
        };
      })
    );
  }

  function deleteTodo(id) {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== id)
    );
  }

  return (
    <main>
      <h1>Todos</h1>
      <TodoList
        todos={todos}
        onDeleteTodo={deleteTodo}
        onToggleTodo={toggleTodo}
      />
      <CreateNewTodo onAddTodo={addTodo} />
    </main>
  );
}

export default App;
```

```jsx
// CreateNewTodo.js
import { useId, useState } from 'react';

function CreateNewTodo({ onAddTodo }) {
  const inputId = useId();
  const [draft, setDraft] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    const text = draft.trim();

    if (text === '') {
      return;
    }

    onAddTodo(text);
    setDraft('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor={inputId}>New todo</label>
      <input
        id={inputId}
        value={draft}
        onChange={(event) => {
          setDraft(event.target.value);
        }}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default CreateNewTodo;
```

```jsx
// TodoList.js
import { X } from 'lucide-react';

function TodoList({
  todos,
  onDeleteTodo,
  onToggleTodo,
}) {
  if (todos.length === 0) {
    return <p>No todos yet.</p>;
  }

  return (
    <ol>
      {todos.map((todo) => (
        <li key={todo.id}>
          <button
            aria-pressed={todo.isCompleted}
            type="button"
            onClick={() => onToggleTodo(todo.id)}
          >
            {todo.text}
            {todo.isCompleted ? ' — completed' : ''}
          </button>

          <button
            aria-label={`Delete ${todo.text}`}
            type="button"
            onClick={() => onDeleteTodo(todo.id)}
          >
            <X aria-hidden="true" />
          </button>
        </li>
      ))}
    </ol>
  );
}

export default TodoList;
```

这种设计遵循最小权限原则：子组件可以表达允许执行的意图，却无法任意替换状态。列表规则也被集中到 `App` 中，更容易检查，并可以在之后移入 reducer。
