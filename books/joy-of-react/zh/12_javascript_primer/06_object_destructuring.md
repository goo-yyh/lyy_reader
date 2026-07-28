# 对象解构

对象解构会把属性提取为绑定：

```js
const user = {
  id: 'u1',
  name: 'François',
  country: 'Canada',
};

const { name, country } = user;

console.log(name); // François
console.log(country); // Canada
```

属性名决定提取内容，属性顺序并不重要。

## 重命名与默认值

使用 `property: localName` 可以避开命名冲突，或创建更清晰的局部绑定：

```js
const name = 'Application name';
const user = { name: 'Mei', role: 'admin' };

const { name: userName, role } = user;

console.log(name); // Application name
console.log(userName); // Mei
```

只有属性值为 `undefined` 时，默认值才会生效：

```js
const settings = {
  language: undefined,
  theme: null,
};

const {
  language = 'en',
  theme = 'light',
  density = 'comfortable',
} = settings;

console.log(language); // en
console.log(theme); // null
console.log(density); // comfortable
```

`null` 是显式值，因此不会触发解构默认值。

## 嵌套解构

解构模式可以沿着对象形状展开：

```js
const order = {
  id: 'o1',
  shipping: {
    city: 'Shanghai',
    country: 'China',
  },
};

const {
  id,
  shipping: { city, country },
} = order;
```

这个模式要求 `shipping` 不是 nullish 值。如果它可能缺失，应提供一个默认对象：

```js
const {
  shipping: {
    city = 'Unknown',
  } = {},
} = order;
```

这能处理 `shipping === undefined`，但不能处理 `shipping === null`。如果两种情况都可能出现，应先规范化可空数据，再做解构。

## 对象 rest

对象 rest 会把其余自有可枚举属性收集到一个新对象中：

```js
const product = {
  id: 'p1',
  name: 'Keyboard',
  price: 120,
  internalCost: 75,
};

const { internalCost, ...publicProduct } = product;

console.log(publicProduct);
// { id: 'p1', name: 'Keyboard', price: 120 }
```

这是浅拷贝，嵌套对象仍然共享引用。

## 解构函数参数

函数经常接收一个 options 对象，并在边界处解构：

```js
function createRequest({
  method = 'GET',
  retries = 2,
  signal,
} = {}) {
  return { method, retries, signal };
}

createRequest();
createRequest({ method: 'POST', retries: 0 });
```

外层 `= {}` 处理缺失参数；属性默认值处理对象内部缺失或为 `undefined` 的属性。

React 组件经常解构 props：

```jsx
function IconButton({ icon: Icon, label, disabled = false }) {
  return (
    <button type="button" disabled={disabled}>
      <Icon aria-hidden="true" />
      {label}
    </button>
  );
}
```

把 `icon` 重命名为 `Icon`，可以创建 JSX 组件所要求的首字母大写绑定。

## 练习

实现 `summarizeUser`。它应允许不传参数，支持缺失的 `preferences` 对象，把 `name` 重命名为 `displayName`，并把主题默认设为 `"system"`。

```js
summarizeUser({
  name: 'Ada',
  preferences: { theme: 'dark' },
});
// { displayName: 'Ada', theme: 'dark' }

summarizeUser({ name: 'Lin' });
// { displayName: 'Lin', theme: 'system' }
```

## 解答

```js
function summarizeUser({
  name: displayName = 'Anonymous',
  preferences: {
    theme = 'system',
  } = {},
} = {}) {
  return {
    displayName,
    theme,
  };
}
```

这里有两个相互独立的默认值：外层默认值保护缺失的函数参数，嵌套默认值保护缺失的 `preferences` 属性。
