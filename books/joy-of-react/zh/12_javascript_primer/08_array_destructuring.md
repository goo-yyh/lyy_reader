# 数组解构

数组解构按照位置提取值：

```js
const fruits = ['apple', 'banana', 'cantaloupe'];
const [firstFruit, secondFruit] = fruits;

console.log(firstFruit); // apple
console.log(secondFruit); // banana
```

左侧模式会从右侧可迭代对象中解包值：

```js
const coordinates = [12, 48];
const [x, y] = coordinates;
```

与对象解构不同，变量名和来源无关，位置决定分配哪个值。

## 跳过值、默认值与 rest

留下空位置可以跳过一个项目：

```js
const colors = ['red', 'green', 'blue'];
const [, secondColor] = colors;

console.log(secondColor); // green
```

如果目标位置相隔很远，直接使用索引通常比连续留出多个空位更清晰。

当对应项目缺失或为 `undefined` 时，默认值会生效：

```js
const dimensions = [320];
const [width = 0, height = 180] = dimensions;

console.log(width); // 320
console.log(height); // 180
```

rest 元素会收集所有剩余值，而且必须位于最后：

```js
const scores = [98, 91, 87, 84];
const [highest, ...otherScores] = scores;

console.log(highest); // 98
console.log(otherScores); // [91, 87, 84]
```

## 交换值与返回元组

解构可以在不使用临时变量的情况下交换两个绑定：

```js
let left = 'L';
let right = 'R';

[left, right] = [right, left];
```

函数或 Hook 也经常返回固定位置的元组：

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

当各位置含义稳定时，元组很简洁。如果使用者需要按名称选择值，或者返回结构可能继续增长，对象会更清晰。

## 练习

提取状态、第一条错误和其余错误。状态缺失时使用 `"unknown"`，第一条错误缺失时使用 `"No error"`。

```js
const result = [
  'failed',
  'Invalid email',
  'Password too short',
  'Terms not accepted',
];
```

## 解答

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

rest 元素会创建一个新数组，其中包含前两个位置之后的所有内容。
