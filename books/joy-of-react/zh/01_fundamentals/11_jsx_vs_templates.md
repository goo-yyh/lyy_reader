# JSX 与模板语言

JSX 经常被拿来与 Handlebars、EJS、Pug 等模板语言比较。它们都会把标记与动态值写在一起，但求值时机和产物并不相同。

## 比较 JSX 与模板语言

假设有一段 Handlebars 模板：

```html
<div>
  {{#if user}}
    <h1>{{user.name}}</h1>
  {{/if}}
</div>
```

Handlebars 会把模板编译成渲染函数。使用数据调用这个函数时，`#if` 等 helper 才会求值，并生成 HTML 字符串。如果传入名为 Sujata 的用户，结果会是 `"<div><h1>Sujata</h1></div>"`。

模板语言通常带有自己的领域专用语言（DSL），包含特殊语法与关键字。上例中的 `#if` 是条件渲染助手，`#each` 则用于遍历数组。

对于 JSX，构建工具会把标记语法转换为 JavaScript 表达式，但不会在构建时判断 `user` 是否存在。组件每次渲染时才会计算这个条件：

```jsx
<div>
  {user && <h1>{user.name}</h1>}
</div>
```

它会编译为：

```js
React.createElement(
  'div',
  {},
  user && React.createElement(
    'h1',
    {},
    user.name
  )
);
```

生成代码中仍然保留着 `user && ...`，说明 JSX 转换阶段并没有求出条件结果。

实际区别可以概括为：

- 字符串模板引擎会用数据计算自己的表达式或 helper 语法，通常产出文本或 HTML。
- JSX 会变成创建 React 元素的普通 JavaScript 表达式。组件渲染会计算周围的 JavaScript，React 随后再把这些元素描述与目标渲染器协调。

因此，JSX 使用 JavaScript 运算符和方法表达条件与迭代，例如 `.filter`、`.map`、`.slice` 和 `.reduce`。模板系统本身差异很大：有些刻意只暴露少量 helper，有些则支持更丰富的表达式。两种模型没有绝对优劣；关键是理解表达式何时执行，以及系统最终产出什么。
