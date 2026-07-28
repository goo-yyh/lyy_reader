# Arrow Functions

Arrow functions are function expressions with compact syntax:

```js
function doubleTraditional(number) {
  return number * 2;
}

const doubleArrow = (number) => number * 2;
```

They are especially useful as callbacks:

```js
const names = ['Ada', 'Lin', 'Grace'];
const upperNames = names.map((name) => name.toUpperCase());
```

## Expression bodies and block bodies

An expression body returns its value implicitly:

```js
const add = (left, right) => left + right;
```

A block body can contain statements and needs an explicit `return`:

```js
const add = (left, right) => {
  const result = left + right;
  return result;
};
```

Parentheses can format a long expression across lines without changing it into a block:

```js
const findAvailableRoom = (rooms) => (
  rooms.find((room) => room.capacity > 0 && !room.reserved)
);
```

To implicitly return an object literal, wrap the object in parentheses:

```js
const createUser = (name) => ({
  name,
  active: true,
});
```

Without the parentheses, braces after `=>` are parsed as a function body.

## Parameter parentheses

Parentheses are optional for exactly one simple parameter:

```js
const square = number => number * number;
```

They are required for zero parameters, multiple parameters, defaults, rest parameters, or destructuring:

```js
const now = () => Date.now();
const multiply = (left, right) => left * right;
const greet = (name = 'friend') => `Hello, ${name}`;
const sum = (...numbers) => numbers.reduce((total, value) => total + value, 0);
const getName = ({ name }) => name;
```

Many codebases always include parentheses for consistency.

## Lexical `this`

Arrow functions do not create their own `this`, `arguments`, or `super`. They capture those bindings from the surrounding scope.

This makes an arrow useful inside a method:

```js
const counter = {
  value: 0,
  incrementLater() {
    window.setTimeout(() => {
      this.value += 1;
    }, 100);
  },
};
```

The callback inherits `this` from `incrementLater`. By contrast, an arrow should not be used as an object method when the method needs the receiver as `this`:

```js
const counter = {
  value: 0,
  increment: () => {
    this.value += 1; // `this` is not `counter`
  },
};
```

In modern React function components, code normally uses props, state, and closures instead of `this`.

## Other differences from traditional functions

Arrow functions:

- cannot be called with `new`;
- do not have a `prototype` property for constructed instances;
- cannot be generator functions;
- do not have their own `arguments` object—use rest parameters instead.

Use a traditional function when constructor behavior, dynamic `this`, or a generator is required. Choose based on semantics rather than length alone.

## Practice

Convert this function to an arrow function with an implicit object return:

```js
function formatUser(user, index) {
  return {
    id: user.id,
    label: `${index + 1}. ${user.name}`,
  };
}
```

## Solution

```js
const formatUser = (user, index) => ({
  id: user.id,
  label: `${index + 1}. ${user.name}`,
});
```

The parentheses disambiguate the returned object from a block body.
