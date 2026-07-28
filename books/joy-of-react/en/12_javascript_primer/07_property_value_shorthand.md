# Object Literal Shorthand

When a property name matches an in-scope binding, the value can be omitted:

```js
const name = 'Ahmed';
const age = 26;

const user = {
  name,
  age,
};

console.log(user);
// { name: 'Ahmed', age: 26 }
```

This **property value shorthand** is equivalent to `{ name: name, age: age }`. It works only when the desired property name and binding name are identical:

```js
const userName = 'Ahmed';

const user = {
  name: userName,
};
```

## Method shorthand

Object literals also have concise method syntax:

```js
const counter = {
  value: 0,
  increment() {
    this.value += 1;
  },
};
```

`increment() {}` is method syntax, whereas `increment: () => {}` stores an arrow function. The difference matters when the method uses `this`.

## Computed property names

Square brackets evaluate an expression to choose a property name:

```js
const field = 'email';
const value = 'ada@example.com';

const update = {
  [field]: value,
};

console.log(update);
// { email: 'ada@example.com' }
```

This is useful for form updates where the changed field is known only at runtime.

## Practice

Write `makeAction(type, payload)` so it returns an object with `type`, `payload`, and a method named `describe` that returns `"TYPE: value"`.

## Solution

```js
function makeAction(type, payload) {
  return {
    type,
    payload,
    describe() {
      return `${type}: ${String(payload)}`;
    },
  };
}

const action = makeAction('SAVE', 3);
console.log(action.describe()); // SAVE: 3
```

The first two properties use value shorthand, and `describe` uses method shorthand.
