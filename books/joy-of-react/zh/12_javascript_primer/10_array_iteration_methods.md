# 矩阵迭代方法

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/08-array-iteration-methods

一个小说 React 这是 JSX 不包括任何迭代帮助者。

在大多数诱人语言中,您有自定义的语法如: `{{#each}}` 帮助您通过一组数据进行迁移。 在像Angular和Vue这样的框架里,你有指令像 `v-for` 以管理迭代。

React 这里不提供任何抽象, 所以我们将依赖内在的方法 作为其中的一部分 JavaScript 语言、方法 `map` 和 `filter`.

如果我们能适应这些核心方法, 我们就会有更轻松的时间进行迭代 React在本节中,我们将了解一些最常见和最有用的方法。

## 每个

我们用 `forEach` 当我们想要对阵列中的每个项目进行某种动作时。

以下是一个例子:

```js
const pizzaToppings = [
  'cheese',
  'avocado',
  'halibut',
  'custard',
];

pizzaToppings.forEach((topping) => {
  console.log(topping);
});
```

在这个例子中,我们正在记录每个顶层的值,一次一个。 控制台的输出如下:

```
cheese
avocado
halibut
custard
```

那个 `forEach` 方法接受一个函数作为其参数。 这通常被称为 *callback function*.

“召回功能”一词是指我们传递给另一个功能的功能。 在这种情况下,我们写一个 [arrow function](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/04-arrow-functions) 看起来像这样:

```js
(topping) => {
  console.log(topping);
}
```

我们自己不称这个功能;相反,我们把它当作一个论点, `forEach` 方法。 那个 JavaScript 引擎将为我们调用此功能, 提供 `topping` 参数在数组之上。

### 访问索引

我们传递给 `forEach` 需要第二个可选参数 :

```js
const pizzaToppings = [
  'cheese',
  'avocado',
  'halibut',
  'custard',
];

pizzaToppings.forEach((topping, index) => {
  console.log(index, topping);
});
```

该索引是当前项目数组中的位置,从0. 此代码将登录 :

```
0 cheese
1 avocado
2 halibut
3 custard
```

### 通用格式

JavaScript 给我们一些工具,用于在一个阵列中对项目进行延展。 我们可以用一个 `for` 说来简单多了 没有复杂的召回功能! 所以我们为什么要学习 `.forEach`?

这是最大的优势: `forEach` 属于 a *family* 数组迭代方法。 从整体上看,这个家族允许我们做各种令人惊奇的事情,比如在阵列中找到一个特定的项目,过滤一个列表,还有更多的.

这个家庭的所有方法都遵循同样的基本结构。 例如,他们都支持我们刚刚查看的可选索引参数!

让我们看看这个家庭的另一个成员: `filter` 方法。

## 过滤器

事情开始变得很有趣 `filter`.

举个例子:

```js
const students = [
  { name: 'Aisha', grade: 89 },
  { name: 'Bruno', grade: 55 },
  { name: 'Carlos', grade: 68 },
  { name: 'Dacian', grade: 71 },
  { name: 'Esther', grade: 40 },
];

const studentsWhoPassed = students.filter(student => {
  return student.grade >= 60;
});

console.log(studentsWhoPassed);
/*
  [
    { name: 'Aisha', grade: 89 },
    { name: 'Carlos', grade: 68 },
    { name: 'Dacian', grade: 71 },
  ]
*/
```

在许多方面, `filter` 与“E”非常类似 `forEach`。它需要一个召回函数,该召回函数将在数组中每个项目一次调用。

与 `forEach`不过, `filter` **produces a value.** 具体地说,它产生了一个新的数组,它包含了原数组的一个子集项.

通常情况下,我们的回调函数应该返回布尔值,或者 `true` 或 `false`编辑 `filter` 方法为数组中的每个项目调用此函数一次。 如果回调时返回 `true`,则此项目包含在新阵列中。 否则,则排除.

**Important to note:** 那个 `filter` 方法不修改原始阵列。 这对本课所讨论的所有数组方法都是如此。

这里还有一个例子:

```js
const nums = [5, 12, 15, 31, 40];

const evenNums = nums.filter(num => {
  return num % 2 === 0;
});

console.log(nums); // Hasn't changed: [5, 12, 15, 31, 40]
console.log(evenNums); // [12, 40]
```

## 地图

我们终于有了 `map` 方法。 这是最常用的数组方法, 当与 React.

先举个例子:

```js
const people = [
  { name: 'Aisha', grade: 89 },
  { name: 'Bruno', grade: 55 },
  { name: 'Carlos', grade: 68 },
  { name: 'Dacian', grade: 71 },
  { name: 'Esther', grade: 40 },
];

const screamedNames = people.map(person => {
  return person.name.toUpperCase();
});

console.log(screamedNames);
/*
  ['AISHA', 'BRUNO', 'CARLOS', 'DACIAN', 'ESTHER']
*/
```

在许多方面, `map` 相当像 `forEach`。我们给它一个召回函数, 它在数组上延展, 为数组中的每个项调用函数一次。

**Here's the big difference, though:** `map` 生成一个全新的数组,充满转换值。

那个 `forEach` 函数总是返回 `undefined`:

```js
const nums = [1, 2, 3];

const result = nums.forEach(num => num + 1);

console.log(result); // undefined
```

相比之下, `map` 将“收集”我们从召回中返回的所有值,并将其放入一个新的阵列:

```js
const nums = [1, 2, 3];

const result = nums.map(num => num + 1);

console.log(result); // [2, 3, 4]
```

喜欢 `filter`, `map` 它产生全新的阵列。

另外,新阵列的长度将始终与原阵列完全相同. 我们不能通过返回来"斯基普"某些物品 `false` 或根本不归还任何东西:

```js
const people = [
  { id: 'a', name: 'Aisha' },
  { id: 'b' },
  { id: 'c' },
  { id: 'd', name: 'Dacian' },
  { id: 'e' },
];

const screamedNames = people.map(person => {
  if (person.name) {
    return person.name.toUpperCase();
  }
});

console.log(screamedNames);
/*
  ['AISHA', undefined, undefined, 'DACIAN', undefined]
*/
```

有个有用的方法可以考虑 `map`这就像 `forEach`,除了它"保存"我们从召回返回到一个新的阵列。

### 访问索引

和我们看到的其他方法一样,我们可以通过第二个参数来访问当前项目索引:

```js
const people = [
  { name: 'Aisha', grade: 89 },
  { name: 'Bruno', grade: 55 },
  { name: 'Carlos', grade: 68 },
  { name: 'Dacian', grade: 71 },
  { name: 'Esther', grade: 40 },
];

const numberedNames = people.map((person, index) => {
  return `${index}-${person.name}`;
});

console.log(numberedNames);
/*
  ['0-Aisha', '1-Bruno', '2-Carlos', '3-Dacian', '4-Esther']
*/
```

## 其他方法

我们在这里看到了三种最常用的方法,但实际上还有几种方法遵循同样的格式,包括: `find` (从数组中选择一个单项), `every` (检查是否 *all* 数组中的项目满足某些条件),以及 `reduce` (将数组中的所有项目压缩为单一最终值).

你可以更多地了解这些方法 [on MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array).
