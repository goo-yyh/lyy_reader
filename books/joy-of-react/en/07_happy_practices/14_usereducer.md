# `useReducer`

`useState` and `useReducer` are both useful for local component state. `useState` is usually the clearest choice for independent, straightforward updates. `useReducer` becomes valuable when many events update related state and the transition rules are easier to understand in one place.

The reducer pattern separates two ideas:

1. an **action** describes what happened;
2. a **reducer** calculates the next state from the current state and that action.

The current React API is:

```jsx
const [state, dispatch] = useReducer(
  reducer,
  initialArg,
  optionalInitializer
);
```

Calling `dispatch(action)` asks React to call `reducer(currentState, action)`. The returned value becomes the state for a future render.

## A complete todo reducer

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

Action names describe interactions rather than setter operations. Each action carries only the information the reducer needs. The generated ID is included in the action because ID generation is not pure.

`dispatch` has a stable identity. Like a state setter, it schedules the next render; it does not change the `todos` variable inside the event handler that is already running.

## Reducers must be pure

A reducer must:

- return the same output for the same state and action;
- avoid side effects such as requests, logging, storage writes, or analytics;
- avoid mutating objects and arrays from the existing state;
- return a valid next state for every supported action.

This reducer is impure:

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

Calling it twice with identical inputs produces different IDs. Generate the ID in an event handler and place it on the action instead:

```js
dispatch({
  type: 'todo_added',
  id: crypto.randomUUID(),
  text,
});
```

In development Strict Mode, React calls reducer and initializer functions twice and ignores one result. This helps reveal accidental mutation and other impurities. Correct reducers behave the same no matter how many times React evaluates them.

## Initializers and testing

If initial state is expensive to calculate, pass an initializer as the third argument:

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

A reducer is an ordinary function, so its transition rules can be tested without rendering a component:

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

`useReducer` is not automatically faster than `useState`, and it is not required for every multi-field object. Choose it when named actions and centralized transitions make the state model clearer. See the official React guides to [`useReducer`](https://react.dev/reference/react/useReducer) and [extracting state logic into a reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer).
