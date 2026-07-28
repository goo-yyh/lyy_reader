# Rest 与 Spread 语法

Rest 和 spread 都使用 `...`，但它们的作用取决于上下文：

- **rest** 把剩余值收集到一个绑定中；
- **spread** 把值展开到另一个调用或字面量中。

它们是语法形式，而不是同一个通用 `...` 运算符。

## 剩余参数

剩余参数会把剩余实参收集为一个真正的数组：

```js
function sum(...numbers) {
  return numbers.reduce(
    (total, number) => total + number,
    0
  );
}

sum(1, 2, 3); // 6
```

固定参数可以放在前面：

```js
function logMessage(level, ...parts) {
  console.log(level, parts.join(' '));
}

logMessage('info', 'Server', 'started');
// info Server started
```

一个函数只能有一个剩余参数，而且它必须位于最后：

```text
function invalid(...first, ...second) {}
function alsoInvalid(...rest, finalValue) {}
```

与旧式的类数组 `arguments` 对象不同，剩余参数是数组，也能自然用于箭头函数。

## 解构中的 Rest

数组 rest 会收集剩余位置：

```js
const [first, ...remaining] = [10, 20, 30];

console.log(first); // 10
console.log(remaining); // [20, 30]
```

对象 rest 会收集剩余的自有可枚举属性：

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

这很适合塑造数据，但不能构成完整安全边界。只有经过明确批准的字段才应该离开可信服务端。

## 函数调用与数组中的 Spread

可迭代对象可以展开为函数实参：

```js
const values = [4, 9, 2];
const maximum = Math.max(...values);

console.log(maximum); // 9
```

数组 spread 可以复制、组合或插入值：

```js
const first = [1, 2];
const second = [3, 4];

const combined = [0, ...first, ...second, 5];
// [0, 1, 2, 3, 4, 5]
```

字符串和其他可迭代对象也可以展开到数组中：

```js
const letters = [...'cat'];
// ['c', 'a', 't']
```

## 对象 Spread 与覆盖顺序

对象 spread 会把自有可枚举属性复制到一个新对象中：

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

属性从左到右应用。后面出现的同名属性会覆盖前面的属性：

```js
const settings = {
  ...saved,
  pageSize: 10,
};
```

这里显式的 `pageSize` 总会胜出。

## 拷贝是浅层的

数组和对象 spread 会创建新的外层容器，但嵌套对象仍然保留原有身份：

```js
const original = {
  profile: { name: 'Ada' },
};

const copy = { ...original };

console.log(copy !== original); // true
console.log(copy.profile === original.profile); // true
```

进行不可变更新时，应复制每一层发生变化的结构：

```js
const updated = {
  ...original,
  profile: {
    ...original.profile,
    name: 'Grace',
  },
};
```

Spread 不会保留 class 实例、Date、Map 或 Set 的特殊内部槽。应使用适合这些类型的 API。

## 练习

合并 `defaults` 和 `saved`，让保存过的标量设置优先，但按顺序保留两个对象中的标签。不要修改任何来源对象。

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

## 解答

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

显式 `tags` 属性放在最后，因此它会用一个新组合数组替换从 `saved` 复制来的数组。
