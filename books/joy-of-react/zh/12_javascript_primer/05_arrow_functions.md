# 箭头函数

箭头函数是一种语法紧凑的函数表达式：

```js
function doubleTraditional(number) {
  return number * 2;
}

const doubleArrow = (number) => number * 2;
```

它特别适合用作回调：

```js
const names = ['Ada', 'Lin', 'Grace'];
const upperNames = names.map((name) => name.toUpperCase());
```

## 表达式函数体与块函数体

表达式函数体会隐式返回它的值：

```js
const add = (left, right) => left + right;
```

块函数体可以包含多条语句，并且需要显式 `return`：

```js
const add = (left, right) => {
  const result = left + right;
  return result;
};
```

括号可以把较长表达式排成多行，而不会把它变成代码块：

```js
const findAvailableRoom = (rooms) => (
  rooms.find((room) => room.capacity > 0 && !room.reserved)
);
```

要隐式返回对象字面量，需要用括号包住对象：

```js
const createUser = (name) => ({
  name,
  active: true,
});
```

如果没有括号，`=>` 后面的花括号会被解析为函数体。

## 参数括号

只有一个简单参数时，括号可以省略：

```js
const square = number => number * number;
```

零个参数、多个参数、默认值、剩余参数或解构参数都必须使用括号：

```js
const now = () => Date.now();
const multiply = (left, right) => left * right;
const greet = (name = 'friend') => `Hello, ${name}`;
const sum = (...numbers) => numbers.reduce((total, value) => total + value, 0);
const getName = ({ name }) => name;
```

许多代码库为了保持一致，会始终保留括号。

## 词法 `this`

箭头函数不会创建自己的 `this`、`arguments` 或 `super`，而是从外层作用域捕获这些绑定。

因此，箭头函数很适合出现在方法内部：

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

回调会继承 `incrementLater` 中的 `this`。相反，如果对象方法需要把接收者作为 `this`，就不应把它写成箭头函数：

```js
const counter = {
  value: 0,
  increment: () => {
    this.value += 1; // `this` is not `counter`
  },
};
```

现代 React 函数组件通常使用 props、状态和闭包，而不是 `this`。

## 与传统函数的其他区别

箭头函数：

- 不能通过 `new` 调用；
- 没有用于构造实例的 `prototype` 属性；
- 不能成为生成器函数；
- 没有自己的 `arguments` 对象，应改用剩余参数。

需要构造函数行为、动态 `this` 或生成器时，应使用传统函数。选择应基于语义，而不只是代码长度。

## 练习

把以下函数转换为隐式返回对象的箭头函数：

```js
function formatUser(user, index) {
  return {
    id: user.id,
    label: `${index + 1}. ${user.name}`,
  };
}
```

## 解答

```js
const formatUser = (user, index) => ({
  id: user.id,
  label: `${index + 1}. ${user.name}`,
});
```

括号可以消除返回对象与块函数体之间的歧义。
