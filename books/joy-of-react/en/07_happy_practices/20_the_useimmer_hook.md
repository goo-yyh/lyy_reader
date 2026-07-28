# The `useImmer` Hooks

The Immer organization maintains the optional [`use-immer`](https://github.com/immerjs/use-immer) package. It wraps React state updaters and reducers in `produce`.

Install both packages:

```bash
npm install immer use-immer
```

## `useImmer`

`useImmer` resembles `useState`, but its updater accepts an Immer recipe:

```jsx
import { useImmer } from 'use-immer';

function ProfileEditor() {
  const [profile, updateProfile] = useImmer({
    name: 'Ada',
    contact: {
      city: 'London',
      email: 'ada@example.com',
    },
  });

  return (
    <form>
      <label>
        Name
        <input
          value={profile.name}
          onChange={(event) => {
            updateProfile((draft) => {
              draft.name = event.target.value;
            });
          }}
        />
      </label>

      <label>
        City
        <input
          value={profile.contact.city}
          onChange={(event) => {
            updateProfile((draft) => {
              draft.contact.city =
                event.target.value;
            });
          }}
        />
      </label>
    </form>
  );
}

export default ProfileEditor;
```

The updater can also receive a complete replacement value, but draft recipes are the main reason to choose this Hook.

## `useImmerReducer`

`useImmerReducer` resembles `useReducer`, but the reducer receives an editable draft:

```jsx
import {
  useImmerReducer,
} from 'use-immer';

const initialState = {
  count: 0,
  history: [],
};

function counterReducer(draft, action) {
  switch (action.type) {
    case 'incremented': {
      draft.count += 1;
      draft.history.push(draft.count);
      return;
    }

    case 'decremented': {
      draft.count -= 1;
      draft.history.push(draft.count);
      return;
    }

    case 'reset': {
      return initialState;
    }
  }

  throw new Error(
    `Unknown action: ${action.type}`
  );
}

function Counter() {
  const [state, dispatch] = useImmerReducer(
    counterReducer,
    initialState
  );

  return (
    <section aria-labelledby="counter-heading">
      <h2 id="counter-heading">
        Count: {state.count}
      </h2>
      <button
        type="button"
        onClick={() => {
          dispatch({ type: 'decremented' });
        }}
      >
        Decrement
      </button>
      <button
        type="button"
        onClick={() => {
          dispatch({ type: 'incremented' });
        }}
      >
        Increment
      </button>
      <button
        type="button"
        onClick={() => {
          dispatch({ type: 'reset' });
        }}
      >
        Reset
      </button>

      <p>
        History: {state.history.join(', ') || 'None'}
      </p>
    </section>
  );
}

export default Counter;
```

The `incremented` and `decremented` branches mutate the draft and return no replacement. The `reset` branch does not mutate the draft; it returns a complete replacement. Mixing both approaches in one branch is invalid.

## Choosing an API

- Use `useState` for small, independent values and simple replacements.
- Use `useReducer` when named actions and centralized transitions make the state model clearer.
- Add `produce` when immutable updates become deeply nested or noisy.
- Use `useImmer` or `useImmerReducer` when the project accepts an extra Hook package and the team understands that the callback parameter is a draft.

The wrappers reduce ceremony, not the underlying rules. Reducers still need to be pure, actions should remain meaningful, and all mutation must stay inside an Immer recipe.
