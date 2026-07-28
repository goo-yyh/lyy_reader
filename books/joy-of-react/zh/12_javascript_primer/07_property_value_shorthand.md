# 对象字面量简写

当属性名与当前作用域中的绑定同名时，可以省略属性值：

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

这种**属性值简写**等价于 `{ name: name, age: age }`。只有目标属性名和绑定名相同时才能使用：

```js
const userName = 'Ahmed';

const user = {
  name: userName,
};
```

## 方法简写

对象字面量也有简洁的方法语法：

```js
const counter = {
  value: 0,
  increment() {
    this.value += 1;
  },
};
```

`increment() {}` 是方法语法，而 `increment: () => {}` 存储的是箭头函数。当方法使用 `this` 时，这个区别很重要。

## 计算属性名

方括号会计算表达式，以确定属性名：

```js
const field = 'email';
const value = 'ada@example.com';

const update = {
  [field]: value,
};

console.log(update);
// { email: 'ada@example.com' }
```

这对表单更新很有用，因为发生变化的字段可能只有在运行时才确定。

## 练习

编写 `makeAction(type, payload)`，让它返回一个包含 `type`、`payload` 和 `describe` 方法的对象；该方法应返回 `"TYPE: value"`。

## 解答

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

前两个属性使用属性值简写，`describe` 使用方法简写。
