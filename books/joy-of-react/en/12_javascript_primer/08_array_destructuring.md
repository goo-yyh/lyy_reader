# Array Destructuring

Array destructuring extracts values by position:

```js
const fruits = ['apple', 'banana', 'cantaloupe'];
const [firstFruit, secondFruit] = fruits;

console.log(firstFruit); // apple
console.log(secondFruit); // banana
```

The pattern on the left unpacks values from the iterable on the right:

```js
const coordinates = [12, 48];
const [x, y] = coordinates;
```

Unlike object destructuring, variable names are independent of the source. Position determines which value is assigned.

## Skipping values, defaults, and rest

Leave an empty position to skip an item:

```js
const colors = ['red', 'green', 'blue'];
const [, secondColor] = colors;

console.log(secondColor); // green
```

For distant positions, direct indexing is often clearer than several consecutive gaps.

Defaults apply when the corresponding item is missing or `undefined`:

```js
const dimensions = [320];
const [width = 0, height = 180] = dimensions;

console.log(width); // 320
console.log(height); // 180
```

A rest element gathers all remaining values and must come last:

```js
const scores = [98, 91, 87, 84];
const [highest, ...otherScores] = scores;

console.log(highest); // 98
console.log(otherScores); // [91, 87, 84]
```

## Swapping and returned tuples

Destructuring can swap two bindings without a temporary variable:

```js
let left = 'L';
let right = 'R';

[left, right] = [right, left];
```

It is also common for a function or hook to return a fixed-position tuple:

```js
function createCounter() {
  let value = 0;
  const increment = () => {
    value += 1;
  };

  return [() => value, increment];
}

const [getValue, increment] = createCounter();
```

Tuples are concise when positions have stable meanings. An object is clearer when consumers should select values by name or when the return shape may grow.

## Practice

Extract the status, first error, and remaining errors. Use `"unknown"` when status is missing and `"No error"` when the first error is missing.

```js
const result = [
  'failed',
  'Invalid email',
  'Password too short',
  'Terms not accepted',
];
```

## Solution

```js
const result = [
  'failed',
  'Invalid email',
  'Password too short',
  'Terms not accepted',
];

const [
  status = 'unknown',
  firstError = 'No error',
  ...remainingErrors
] = result;

console.log(status); // failed
console.log(firstError); // Invalid email
console.log(remainingErrors);
// ['Password too short', 'Terms not accepted']
```

The rest element creates a new array containing everything after the first two positions.
