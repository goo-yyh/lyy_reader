# Exercises

## Todo list with capability-focused props

Consider a todo application with three state-changing operations:

1. add a todo;
2. toggle a todo between incomplete and complete;
3. delete a todo.

The first version gives child components the raw `setTodos` function:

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

This API gives both children permission to replace the entire list in any way. Refactor it so each child receives only the operations it needs.

### Acceptance criteria

- `CreateNewTodo` can only request that a todo be added.
- `TodoList` can only request that a todo be toggled or deleted.
- State updates use the functional updater form, so several updates in one event are based on the latest state.
- Empty or whitespace-only todos are rejected.
- Toggle buttons expose their pressed state, and icon-only delete buttons have accessible names.
- IDs are created in the event-handling layer, not during rendering.

## Solution

The application owns the business operations and passes narrow callbacks to its children:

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

This design follows the principle of least privilege: a child can express an allowed intent but cannot perform an arbitrary state replacement. It also centralizes the list rules in `App`, where they are easier to inspect and later move into a reducer.
