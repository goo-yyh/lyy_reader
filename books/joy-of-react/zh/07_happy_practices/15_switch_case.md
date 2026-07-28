# `switch` / `case`

Reducer 可以使用 `if` 语句、查找表，或者任何清晰的控制流。`switch` 语句是一种常见约定，因为每种 action 类型都会成为一个明确可见的分支：

```js
function reducer(state, action) {
  switch (action.type) {
    case 'item_added': {
      return {
        ...state,
        items: [...state.items, action.item],
      };
    }

    case 'item_removed': {
      return {
        ...state,
        items: state.items.filter(
          (item) => item.id !== action.id
        ),
      };
    }
  }

  throw new Error(
    `Unknown action: ${action.type}`
  );
}
```

`switch` 使用严格相等比较括号中的表达式和每个 `case`。找到匹配项后，执行会从该分支开始。

## 为每个分支创建作用域

`case` 后面的花括号并不是 `switch` 语法的必需部分，但它们能创建独立的块级作用域：

```js
switch (action.type) {
  case 'request_started': {
    const requestedAt = action.requestedAt;

    return {
      status: 'loading',
      requestedAt,
    };
  }

  case 'request_finished': {
    const requestedAt = state.requestedAt;

    return {
      status: 'ready',
      requestedAt,
      data: action.data,
    };
  }
}
```

如果没有这些花括号，两个 `const requestedAt` 声明会共享同一个 `switch` 代码块，并导致语法错误。把每个分支视为独立作用域，也能降低以后修改代码的风险。

## 防止意外贯穿

如果没有 `return`、`break` 或 `throw`，执行会继续进入后面的所有 case：

```js
const messages = [];

switch ('warning') {
  case 'warning': {
    messages.push('Check the input');
  }
  case 'success': {
    messages.push('Saved');
  }
}

console.log(messages);
// ['Check the input', 'Saved']
```

贯穿有时是有意为之，但应该很少使用并添加清晰注释。常规的不可变 reducer 会从每个分支返回，因此会退出整个 reducer：

```js
case 'quantity_changed': {
  return {
    ...state,
    quantity: action.quantity,
  };
}
```

Immer reducer 往往会修改 draft，而不是返回新对象。在这种风格中，需要用 `break` 或 `return` 结束分支：

```js
case 'quantity_changed': {
  draft.quantity = action.quantity;
  break;
}
```

## 明确处理未知 action

如果局部 reducer 只接收应用自身控制的 action，那么未知类型通常意味着拼写错误或遗漏了分支。可以在 `switch` 之后快速失败：

```js
throw new Error(
  `Unknown action: ${action.type}`
);
```

静默返回 `undefined` 很危险，因为它会把整个 reducer 状态替换为 `undefined`。对于设计为接收无关第三方 action 的 reducer，返回现有状态可能是合理选择，但这应该是有意设计的 API 决策，而不是意外的兜底行为。

在 TypeScript 中，判别联合配合穷尽检查可以在开发时发现遗漏的 action 类型。在 JavaScript 中，明确的运行时错误能够提供最清楚的失败信息。
