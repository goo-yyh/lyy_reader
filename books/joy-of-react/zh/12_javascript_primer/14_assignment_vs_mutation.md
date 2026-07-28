# 赋值、身份与修改

绑定会把名称与值关联。赋值会改变一个绑定所指向的值：

```js
let status = 'idle';
status = 'loading';
```

`const` 绑定不能重新赋值：

```js
const status = 'idle';
status = 'loading';
// TypeError: Assignment to constant variable
```

`const` 保护的是绑定，而不是值。

## 对象身份与修改

对象和数组拥有身份。属性更新会修改现有对象，而不会重新赋值绑定：

```js
const user = {
  name: 'Hassan',
};

user.name = 'Sujata';

console.log(user);
// { name: 'Sujata' }
```

两个绑定可以引用同一个对象：

```js
const first = { count: 0 };
const second = first;

second.count += 1;

console.log(first.count); // 1
console.log(first === second); // true
```

重新赋值会建立不同关系：

```js
let items = ['a'];
const originalItems = items;

items = [...items, 'b'];

console.log(items === originalItems); // false
console.log(originalItems); // ['a']
```

## 原始值不可变

字符串、数字、bigint、布尔值、symbol、`null` 和 `undefined` 都是原始值。它们的值无法修改：

```js
let greeting = 'hello';
greeting = greeting.toUpperCase();
```

`toUpperCase` 会创建一个新字符串，赋值再把绑定移动到这个字符串。它不会编辑原字符串。

## 浅拷贝

Spread 会创建新的外层对象或数组，但嵌套引用仍然共享：

```js
const original = {
  profile: {
    name: 'Ada',
  },
};

const copy = { ...original };
copy.profile.name = 'Lin';

console.log(original.profile.name); // Lin
```

要进行不可变的嵌套更新，需要复制每一层发生变化的结构：

```js
const updated = {
  ...original,
  profile: {
    ...original.profile,
    name: 'Grace',
  },
};
```

`structuredClone` 可以深度克隆许多受支持的数据结构，但克隆一切并不能代替有意识地建模更新。

## `Object.freeze`

`Object.freeze` 可以阻止顶层属性被添加、删除或修改：

```js
const settings = Object.freeze({
  theme: 'dark',
});

settings.theme = 'light';
// TypeError in strict mode
```

冻结是浅层操作。如果嵌套对象也需要这种保证，必须分别冻结。

## 为什么 React 状态使用不可变更新

React 通常通过引用变化识别新状态，并保留渲染快照。修改现有状态对象可能让更新无法被识别，或者让旧渲染观察到已经改变的数据。

```js
setUser((currentUser) => ({
  ...currentUser,
  name: 'Grace',
}));
```

更新函数会创建一个新对象，并保持旧对象不变。

## 练习

在不修改 `user`、`user.address` 或原始 `tags` 数组的情况下更新城市，同时添加标签 `"verified"`。

```js
const user = {
  name: 'Ada',
  address: {
    city: 'London',
    country: 'UK',
  },
  tags: ['admin'],
};
```

## 解答

```js
const updatedUser = {
  ...user,
  address: {
    ...user.address,
    city: 'Paris',
  },
  tags: [...user.tags, 'verified'],
};

console.log(user.address.city); // London
console.log(user.tags); // ['admin']
console.log(updatedUser.address.city); // Paris
```

每个发生变化的分支都会获得新引用。未变化的原始字段和 `name` 绑定可以安全复用。
