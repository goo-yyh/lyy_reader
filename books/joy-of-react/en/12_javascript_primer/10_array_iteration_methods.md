# Array Iteration Methods

Array methods express common operations without managing loop counters manually. Most receive a callback with three arguments: the current value, its index, and the original array.

## `forEach`: perform a side effect

`forEach` calls the callback once for each visited item and always returns `undefined`:

```js
const names = ['Aisha', 'Bruno', 'Carlos'];

names.forEach((name, index) => {
  console.log(`${index + 1}. ${name}`);
});
```

Use it when the purpose is a side effect such as logging or invoking an external API. The method itself does not replace the array, but the callback can still mutate objects or the array, so purity depends on the callback.

## `map`: transform every item

`map` collects each callback result into a new array of the same length:

```js
const prices = [10, 20, 30];
const pricesWithTax = prices.map((price) => price * 1.2);

console.log(pricesWithTax); // [12, 24, 36]
console.log(prices); // [10, 20, 30]
```

Returning nothing still creates an entry containing `undefined`. Use `filter` when some items should be omitted.

In React, `map` commonly turns data into elements:

```jsx
function UserList({ users }) {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

The key should represent stable item identity rather than the current index.

## `filter`: retain matching items

`filter` returns a new array containing items whose callback result is truthy:

```js
const students = [
  { name: 'Aisha', grade: 89 },
  { name: 'Bruno', grade: 55 },
  { name: 'Carlos', grade: 68 },
];

const passing = students.filter((student) => student.grade >= 60);
```

The original array is unchanged, but both arrays contain references to the same student objects. Mutating one student is visible through both arrays.

## Search and aggregation

Several related methods answer different questions:

```js
const numbers = [3, 8, 12, 17];

numbers.find((number) => number > 10); // 12
numbers.findIndex((number) => number > 10); // 2
numbers.some((number) => number % 2 === 0); // true
numbers.every((number) => number > 0); // true
numbers.reduce((total, number) => total + number, 0); // 40
```

- `find` returns the first matching value or `undefined`.
- `findIndex` returns its index or `-1`.
- `some` stops at the first truthy match.
- `every` stops at the first falsy result.
- `reduce` carries an accumulator through the array. Supply an explicit initial value unless omission is intentional and the empty-array behavior is handled.

## Mutation and modern copying methods

`map`, `filter`, and `slice` create new arrays. `sort`, `reverse`, and `splice` mutate the original:

```js
const values = [3, 1, 2];
const sorted = values.toSorted((a, b) => a - b);

console.log(values); // [3, 1, 2]
console.log(sorted); // [1, 2, 3]
```

Modern `toSorted`, `toReversed`, and `toSpliced` provide copying counterparts. `[...values].sort(...)` remains useful when older runtimes must be supported.

Callbacks passed to `forEach` are not awaited as a group. For concurrent asynchronous transformation, use `Promise.all` with `map`:

```js
const results = await Promise.all(
  urls.map((url) => fetch(url))
);
```

## Practice

From the orders below, create an array of totals for paid orders, then calculate their grand total.

```js
const orders = [
  { id: 'a', paid: true, quantity: 2, unitPrice: 10 },
  { id: 'b', paid: false, quantity: 5, unitPrice: 8 },
  { id: 'c', paid: true, quantity: 3, unitPrice: 7 },
];
```

## Solution

```js
const orders = [
  { id: 'a', paid: true, quantity: 2, unitPrice: 10 },
  { id: 'b', paid: false, quantity: 5, unitPrice: 8 },
  { id: 'c', paid: true, quantity: 3, unitPrice: 7 },
];

const paidTotals = orders
  .filter((order) => order.paid)
  .map((order) => order.quantity * order.unitPrice);

const grandTotal = paidTotals.reduce(
  (total, orderTotal) => total + orderTotal,
  0
);

console.log(paidTotals); // [20, 21]
console.log(grandTotal); // 41
```

Each stage has one responsibility: choose paid orders, transform them into totals, and aggregate those totals.
