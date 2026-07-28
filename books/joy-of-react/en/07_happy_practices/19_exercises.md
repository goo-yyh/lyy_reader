# Exercises

## Refactor a gradient generator to Immer

The following component uses a hand-written immutable reducer. Refactor only `gradientReducer` so it uses Immer while preserving the component's behavior.

### Acceptance criteria

- Import the named `produce` export from `immer`.
- Call `produce` inside the reducer.
- Add, remove, and edit colors by mutating the draft.
- Keep at least two colors and at most five.
- Do not mutate the draft and return a replacement value in the same branch.
- Throw for unknown action types.

### Starting point

```jsx
import { useReducer } from 'react';
import { produce } from 'immer';

const initialState = {
  colors: [
    { id: 'start', value: '#ff6b6b' },
    { id: 'end', value: '#4dabf7' },
  ],
};

function gradientReducer(state, action) {
  switch (action.type) {
    case 'color_added': {
      if (state.colors.length >= 5) {
        return state;
      }

      return {
        ...state,
        colors: [...state.colors, action.color],
      };
    }

    case 'color_removed': {
      if (state.colors.length <= 2) {
        return state;
      }

      return {
        ...state,
        colors: state.colors.filter(
          (color) => color.id !== action.id
        ),
      };
    }

    case 'color_changed': {
      return {
        ...state,
        colors: state.colors.map((color) => {
          if (color.id !== action.id) {
            return color;
          }

          return {
            ...color,
            value: action.value,
          };
        }),
      };
    }
  }

  throw new Error(
    `Unknown action: ${action.type}`
  );
}

function GradientGenerator() {
  const [state, dispatch] = useReducer(
    gradientReducer,
    initialState
  );

  const gradient = `linear-gradient(
    90deg,
    ${state.colors
      .map((color) => color.value)
      .join(', ')}
  )`;

  return (
    <main>
      <h1>Gradient generator</h1>

      <div
        aria-label="Gradient preview"
        role="img"
        style={{
          width: '100%',
          minHeight: 160,
          background: gradient,
        }}
      />

      <ul>
        {state.colors.map((color, index) => (
          <li key={color.id}>
            <label>
              Color {index + 1}
              <input
                type="color"
                value={color.value}
                onChange={(event) => {
                  dispatch({
                    type: 'color_changed',
                    id: color.id,
                    value: event.target.value,
                  });
                }}
              />
            </label>
            <button
              disabled={state.colors.length <= 2}
              type="button"
              onClick={() => {
                dispatch({
                  type: 'color_removed',
                  id: color.id,
                });
              }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <button
        disabled={state.colors.length >= 5}
        type="button"
        onClick={() => {
          dispatch({
            type: 'color_added',
            color: {
              id: crypto.randomUUID(),
              value: '#51cf66',
            },
          });
        }}
      >
        Add color
      </button>
    </main>
  );
}

export default GradientGenerator;
```

## Solution

Replace the starting reducer with this version:

```js
function gradientReducer(state, action) {
  return produce(state, (draft) => {
    switch (action.type) {
      case 'color_added': {
        if (draft.colors.length < 5) {
          draft.colors.push(action.color);
        }
        return;
      }

      case 'color_removed': {
        if (draft.colors.length <= 2) {
          return;
        }

        const index = draft.colors.findIndex(
          (color) => color.id === action.id
        );

        if (index !== -1) {
          draft.colors.splice(index, 1);
        }
        return;
      }

      case 'color_changed': {
        const color = draft.colors.find(
          (candidate) =>
            candidate.id === action.id
        );

        if (color) {
          color.value = action.value;
        }
        return;
      }
    }

    throw new Error(
      `Unknown action: ${action.type}`
    );
  });
}
```

Each matching branch edits the draft and returns without a replacement value. Immer then finalizes the draft into the immutable next state.
