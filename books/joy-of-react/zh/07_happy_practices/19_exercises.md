# 练习

## 使用 Immer 重构渐变生成器

下面的组件使用手写的不可变 reducer。请只重构 `gradientReducer`，让它改用 Immer，同时保持组件行为不变。

### 验收标准

- 从 `immer` 导入具名的 `produce`。
- 在 reducer 内部调用 `produce`。
- 通过修改 draft 添加、移除和编辑颜色。
- 始终保留至少两种、至多五种颜色。
- 不要在同一个分支中既修改 draft，又返回替换值。
- 遇到未知 action 类型时抛出错误。

### 起始代码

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

## 解法

用下面这个版本替换起始 reducer：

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

每个匹配分支都会编辑 draft，然后在不返回替换值的情况下结束。Immer 随后把 draft 定稿为不可变的下一状态。
