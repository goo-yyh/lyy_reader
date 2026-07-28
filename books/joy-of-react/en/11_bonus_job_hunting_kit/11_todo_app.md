# Challenge: Todo State and Reducer

Turn a simple form into a small todo application. The goal is not visual styling; it is predictable state transitions and usable form controls.

## Acceptance criteria

- Submitting non-empty text adds one incomplete item and clears the field.
- Empty or whitespace-only text is ignored.
- Every item has a stable unique ID.
- A native checkbox controls each item's completion state.
- Each item can be removed.
- The reducer is pure and returns the existing state for unknown actions.
- Labels and buttons have understandable accessible names.

## Hints

1. Keep tentative input text in component state and committed todos in reducer state.
2. Generate an ID before dispatching so that the reducer remains deterministic.
3. Implement `add`, `toggle`, and `remove` as separate transitions.

## Reference solution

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

## Edge cases and tests

Test the reducer independently: adding trims surrounding whitespace, toggling preserves every other object, removing an unknown ID leaves equivalent content, and an unknown action returns the same array reference. In the interface, submit by pressing Enter, add duplicate labels, toggle one of them, and verify that stable IDs keep their state separate.

The local counter is sufficient for one mounted demo. Persisted or collaborative data needs IDs assigned by the data layer and a strategy for failures, optimistic updates, and conflicts.
