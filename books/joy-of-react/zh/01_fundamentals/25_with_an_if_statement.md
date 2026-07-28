# 使用 if 语句

借助花括号，我们可以在 JSX 中嵌入 JavaScript **表达式**，但不能嵌入 JavaScript **语句**。

因此，下面这种写法是无效的：

```jsx
function Friend({ name, isOnline }) {
  return (
    <li className="friend">
      {if (isOnline) {
        <div className="green-dot" />
      }}

      {name}
    </li>
  );
}
```

为什么它不能工作？看看它编译成 JavaScript 后的样子：

```jsx
function Friend({ name, isOnline }) {
  return React.createElement(
    'li',
    { className: 'friend' },
    if (isOnline) {
      React.createElement('div', { className: 'green-dot' });
    },
    name
  );
}
```

问题在于，不能把 `if` 语句直接放在函数调用的参数中。用一个更简单的例子来说明，这相当于尝试编写下面的代码：

```js
console.log(
  if (isLoggedIn) {
    "Logged in!"
  } else {
    "Not logged in"
  }
)
```

如果你想复习 JavaScript 中**表达式**与**语句**的区别，可以参阅基础课程 [“Statements vs. Expressions” 👀](../12_javascript_primer/03_statements_vs_expressions.md)。

不过，好消息是我们依然可以使用 `if` 语句，只需把它移到上方，不要让它出现在 `React.createElement` 调用内部：

```jsx
function Friend({ name, isOnline }) {
  let prefix;

  if (isOnline) {
    prefix = <div className="green-dot" />;
  }

  return (
    <li className="friend">
      {prefix}
      {name}
    </li>
  );
}

export default Friend;
```

**JSX 并不一定要写在 `return` 语句中。** 在组件定义内部的任何位置，我们都可以把一段 JSX 赋给变量。

上面的 JSX 会编译成：

```jsx
function Friend({ name, isOnline }) {
  let prefix;

  if (isOnline) {
    prefix = React.createElement(
      'div',
      { className: 'green-dot' }
    );
  }

  return React.createElement(
    'li',
    { className: 'friend' },
    prefix,
    name
  );
}
```

在这段代码中，`prefix` 要么被赋值为一个 React 元素，要么保持未定义。**这种写法能够正常工作，是因为 React 会忽略 `undefined` 值。**

> 值为 undefined 的属性
>
> 看看下面这段代码：
>
> ```jsx
> function Greeting() {
>   let someClass;
>
>   return (
>     <div className={someClass}>
>       Hello World
>     </div>
>   );
> }
> ```
>
> 你认为它会生成怎样的标记？
>
> 先猜一猜，再查看答案。
>
> 最终会生成下面的 HTML：
>
> ```html
> <div>
>   Hello World
> </div>
> ```
>
> 上面的代码创建了变量 `someClass`，却没有为它赋值，因此它的值是 `undefined`。
>
> 当 React 发现某个属性被设为 `undefined` 时，会从 DOM 节点中完全省略这个属性。它不会生成 `className=""` 这样的空属性，而会表现得像我们从未尝试设置该属性一样。
>
> `null` 和 `false` 等其他假值也会得到类似处理。
