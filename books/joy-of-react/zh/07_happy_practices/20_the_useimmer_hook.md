# `useImmer` Hooks

Immer 组织维护着一个可选的 [`use-immer`](https://github.com/immerjs/use-immer) 包。它会使用 `produce` 包装 React 状态 updater 和 reducer。

安装两个包：

```bash
npm install immer use-immer
```

## `useImmer`

`useImmer` 与 `useState` 相似，但它的 updater 接收 Immer recipe：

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

Updater 也可以接收一个完整的替换值，但 draft recipe 才是选择这个 Hook 的主要理由。

## `useImmerReducer`

`useImmerReducer` 与 `useReducer` 相似，但 reducer 收到的是可编辑的 draft：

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

`incremented` 和 `decremented` 分支修改 draft，并且不返回替换值。`reset` 分支不修改 draft，而是返回一个完整替换值。在同一个分支中混用两种方式是无效的。

## 选择 API

- 对于较小、相互独立的值和简单替换，使用 `useState`。
- 当命名 action 和集中式转换能让状态模型更清晰时，使用 `useReducer`。
- 当不可变更新变得嵌套过深或过于冗长时，添加 `produce`。
- 当项目接受额外的 Hook 包，而且团队理解回调参数是 draft 时，使用 `useImmer` 或 `useImmerReducer`。

这些包装减少的是样板代码，不会改变底层规则。Reducer 仍然必须保持纯粹，action 仍然应该表达有意义的事件，所有修改都必须限制在 Immer recipe 内。
