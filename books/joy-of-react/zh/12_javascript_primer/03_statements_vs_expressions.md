# 语句与表达式

**表达式**是一段会产生值的 JavaScript；**语句**则是构成程序结构的指令。

这个区别在 JSX 中很重要，因为花括号接收表达式：

```jsx
function Greeting({ name }) {
  return <p>Hello, {name.toUpperCase()}</p>;
}
```

`name.toUpperCase()` 是表达式，因此其结果字符串可以填入 JSX 插槽。

## 表达式

下面每一项都会产生值：

```js
42;
'hello';
5 * 10;
score >= 80;
isAdmin ? 'admin' : 'member';
users.find((user) => user.id === selectedId);
```

表达式可以组合。最后一个示例中，箭头函数包含一个比较表达式，箭头函数本身也是表达式，而调用 `find` 又是另一个表达式。

赋值和函数调用同样是表达式：

```js
let count = 0;

const assignedValue = (count = 3);
const loggedValue = console.log(count);

console.log(assignedValue); // 3
console.log(loggedValue); // undefined
```

表达式可以产生 `undefined`；产生一个值并不意味着这个值一定有用。

## 语句

声明、控制流结构和突然完成指令都属于语句：

```js
const total = 10;

if (total > 5) {
  console.log('large');
}

for (let index = 0; index < total; index += 1) {
  // Repeated statements
}

throw new Error('Stopped');
```

语句内部包含表达式插槽：

```text
const result = /* expression */;

if (/* expression */) {
  return /* expression */;
}
```

任何语法有效的表达式都可以填入这样的插槽，不过它的类型或运行时行为仍可能不符合程序要求。

## 表达式语句

表达式也可以出现在需要语句的位置：

```js
sendAnalyticsEvent();
count += 1;
```

这些是**表达式语句**。程序对表达式求值，然后丢弃结果。表达式和包裹它的语句仍然是两个不同概念。

对象字面量展示了一个重要的语法歧义：

```js
({ status: 'ready' });
```

括号强制把 `{ status: 'ready' }` 解析为对象表达式。在语句开头，裸花括号通常表示一个代码块。

## 为什么语句不能放进 JSX 花括号

`if` 语句不会产生值，因此下面的写法无效：

```text
function Status({ isOnline }) {
  return (
    <p>
      {if (isOnline) { 'Online' } else { 'Offline' }}
    </p>
  );
}
```

应在 JSX 之前或其中使用条件表达式：

```jsx
function Status({ isOnline }) {
  const label = isOnline ? 'Online' : 'Offline';

  return <p>{label}</p>;
}
```

三元表达式会产生两个字符串之一。复杂控制流通常放在返回的 JSX 之前更清晰。

## 练习

把以下代码中有意义的部分分类为语句或表达式，然后修复 JSX：

```text
function Price({ amount, discounted }) {
  return (
    <strong>
      {if (discounted) { amount * 0.8 } else { amount }}
    </strong>
  );
}
```

## 解答

函数声明和 `return` 是语句。`amount`、`discounted`、`amount * 0.8` 和 JSX 元素都是表达式。使用条件表达式替换 `if` 语句：

```jsx
function Price({ amount, discounted }) {
  const finalAmount = discounted ? amount * 0.8 : amount;

  return <strong>{finalAmount}</strong>;
}
```

先计算 `finalAmount`，既能给 JSX 提供一个简单表达式，也能让价格规则便于测试。
