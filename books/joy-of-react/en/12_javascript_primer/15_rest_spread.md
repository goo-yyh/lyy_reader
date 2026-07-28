# Rest and Spread Syntax

Rest and spread both use `...`, but their roles depend on context:

- **rest** collects remaining values into one binding;
- **spread** expands values into another call or literal.

They are syntax forms rather than one universal `...` operator.

## Rest parameters

A rest parameter gathers remaining arguments into a real array:

```js
function sum(...numbers) {
  return numbers.reduce(
    (total, number) => total + number,
    0
  );
}

sum(1, 2, 3); // 6
```

Fixed parameters can come first:

```js
function logMessage(level, ...parts) {
  console.log(level, parts.join(' '));
}

logMessage('info', 'Server', 'started');
// info Server started
```

A function can have only one rest parameter, and it must be last:

```text
function invalid(...first, ...second) {}
function alsoInvalid(...rest, finalValue) {}
```

Unlike the older array-like `arguments` object, a rest parameter is an array and works naturally in arrow functions.

## Rest in destructuring

Array rest gathers remaining positions:

```js
const [first, ...remaining] = [10, 20, 30];

console.log(first); // 10
console.log(remaining); // [20, 30]
```

Object rest gathers remaining own enumerable properties:

```js
const user = {
  id: 'u1',
  name: 'Ada',
  passwordHash: 'secret-value',
};

const { passwordHash, ...publicUser } = user;

console.log(publicUser);
// { id: 'u1', name: 'Ada' }
```

This is convenient for shaping data, but it is not a complete security boundary. Only explicitly approved fields should leave a trusted server.

## Spread in calls and arrays

An iterable can be spread into function arguments:

```js
const values = [4, 9, 2];
const maximum = Math.max(...values);

console.log(maximum); // 9
```

Array spread can copy, combine, or insert values:

```js
const first = [1, 2];
const second = [3, 4];

const combined = [0, ...first, ...second, 5];
// [0, 1, 2, 3, 4, 5]
```

Strings and other iterables can also be spread into arrays:

```js
const letters = [...'cat'];
// ['c', 'a', 't']
```

## Object spread and overwrite order

Object spread copies own enumerable properties into a new object:

```js
const defaults = {
  theme: 'system',
  pageSize: 20,
};

const saved = {
  pageSize: 50,
};

const settings = {
  ...defaults,
  ...saved,
};

console.log(settings);
// { theme: 'system', pageSize: 50 }
```

Properties are applied from left to right. A later property with the same key overwrites an earlier one:

```js
const settings = {
  ...saved,
  pageSize: 10,
};
```

Here the explicit `pageSize` always wins.

## Copies are shallow

Array and object spread create a new outer container, but nested objects retain their identity:

```js
const original = {
  profile: { name: 'Ada' },
};

const copy = { ...original };

console.log(copy !== original); // true
console.log(copy.profile === original.profile); // true
```

Copy every changed level during an immutable update:

```js
const updated = {
  ...original,
  profile: {
    ...original.profile,
    name: 'Grace',
  },
};
```

Spread does not preserve special internal slots from class instances, dates, maps, or sets. Use APIs appropriate to those types.

## Practice

Merge `defaults` and `saved` so saved scalar settings win, but tags from both objects are retained in order. Do not mutate either source.

```js
const defaults = {
  theme: 'system',
  pageSize: 20,
  tags: ['new'],
};

const saved = {
  theme: 'dark',
  tags: ['returning'],
};
```

## Solution

```js
const defaults = {
  theme: 'system',
  pageSize: 20,
  tags: ['new'],
};

const saved = {
  theme: 'dark',
  tags: ['returning'],
};

const settings = {
  ...defaults,
  ...saved,
  tags: [...defaults.tags, ...saved.tags],
};

console.log(settings);
// {
//   theme: 'dark',
//   pageSize: 20,
//   tags: ['new', 'returning']
// }
```

The explicit `tags` property appears last so it replaces the array copied from `saved` with a newly combined array.
