# 数组迭代方法

数组方法可以表达常见操作，而无需手动管理循环计数器。大多数方法会接收一个回调，回调有三个参数：当前值、索引和原数组。

## `forEach`：执行副作用

`forEach` 会为每个访问到的项目调用一次回调，并且始终返回 `undefined`：

```js
const names = ['Aisha', 'Bruno', 'Carlos'];

names.forEach((name, index) => {
  console.log(`${index + 1}. ${name}`);
});
```

当目标是日志记录或调用外部 API 等副作用时，可以使用它。方法本身不会替换数组，但回调仍然可以修改对象或数组，因此是否纯净取决于回调。

## `map`：转换每个项目

`map` 会把每次回调的结果收集到一个长度相同的新数组中：

```js
const prices = [10, 20, 30];
const pricesWithTax = prices.map((price) => price * 1.2);

console.log(pricesWithTax); // [12, 24, 36]
console.log(prices); // [10, 20, 30]
```

不返回值仍会创建一个包含 `undefined` 的项目。如果某些项目应被省略，应使用 `filter`。

在 React 中，`map` 经常把数据转换为元素：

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

key 应代表稳定的项目身份，而不是当前索引。

## `filter`：保留匹配项

`filter` 返回一个新数组，其中包含回调结果为 truthy 的项目：

```js
const students = [
  { name: 'Aisha', grade: 89 },
  { name: 'Bruno', grade: 55 },
  { name: 'Carlos', grade: 68 },
];

const passing = students.filter((student) => student.grade >= 60);
```

原数组不会改变，但两个数组中的学生对象是同一批引用。修改某个学生会通过两个数组都观察到。

## 查找与聚合

几个相关方法可以回答不同问题：

```js
const numbers = [3, 8, 12, 17];

numbers.find((number) => number > 10); // 12
numbers.findIndex((number) => number > 10); // 2
numbers.some((number) => number % 2 === 0); // true
numbers.every((number) => number > 0); // true
numbers.reduce((total, number) => total + number, 0); // 40
```

- `find` 返回第一个匹配值；没有时返回 `undefined`。
- `findIndex` 返回其索引；没有时返回 `-1`。
- `some` 在第一个 truthy 匹配处停止。
- `every` 在第一个 falsy 结果处停止。
- `reduce` 让一个累加器依次经过数组。除非有意省略且已处理空数组行为，否则应显式提供初始值。

## 修改数组与现代复制方法

`map`、`filter` 和 `slice` 会创建新数组；`sort`、`reverse` 和 `splice` 会修改原数组：

```js
const values = [3, 1, 2];
const sorted = values.toSorted((a, b) => a - b);

console.log(values); // [3, 1, 2]
console.log(sorted); // [1, 2, 3]
```

现代 `toSorted`、`toReversed` 和 `toSpliced` 提供了复制式版本。需要支持旧运行时时，仍可使用 `[...values].sort(...)`。

传给 `forEach` 的回调不会作为整体被等待。需要并发异步转换时，应结合 `map` 和 `Promise.all`：

```js
const results = await Promise.all(
  urls.map((url) => fetch(url))
);
```

## 练习

根据以下订单创建已付款订单的金额数组，再计算它们的总金额。

```js
const orders = [
  { id: 'a', paid: true, quantity: 2, unitPrice: 10 },
  { id: 'b', paid: false, quantity: 5, unitPrice: 8 },
  { id: 'c', paid: true, quantity: 3, unitPrice: 7 },
];
```

## 解答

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

每个阶段只承担一个职责：选择已付款订单，把它们转换为金额，再聚合这些金额。
