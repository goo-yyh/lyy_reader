# `switch` / `case`

A reducer can use `if` statements, a lookup table, or any other clear control flow. A `switch` statement is a common convention because every action type becomes a visible branch:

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

`switch` compares the expression in parentheses with each `case` using strict equality. When it finds a match, execution starts at that branch.

## Scope each branch

The braces after a `case` are not required by `switch` syntax, but they create a separate block scope:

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

Without those braces, both `const requestedAt` declarations share the `switch` block and cause a syntax error. Treating every branch as its own scope also makes later edits safer.

## Prevent accidental fall-through

Without `return`, `break`, or `throw`, execution continues into every following case:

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

Fall-through can be intentional, but it should be rare and clearly commented. A conventional immutable reducer returns from each branch, so it exits the entire reducer:

```js
case 'quantity_changed': {
  return {
    ...state,
    quantity: action.quantity,
  };
}
```

An Immer reducer often mutates a draft instead of returning a new object. In that style, end the branch with `break` or `return`:

```js
case 'quantity_changed': {
  draft.quantity = action.quantity;
  break;
}
```

## Handle unknown actions deliberately

If a local reducer receives only actions controlled by the application, an unknown type usually indicates a typo or a missing branch. Fail fast after the `switch`:

```js
throw new Error(
  `Unknown action: ${action.type}`
);
```

Silently returning `undefined` is dangerous because it replaces the entire reducer state with `undefined`. Returning the existing state can be appropriate for reducers designed to receive unrelated third-party actions, but that should be an intentional API decision rather than an accidental fallback.

In TypeScript, a discriminated union plus an exhaustive check can catch missing action types during development. In JavaScript, the explicit runtime error provides the clearest failure.
