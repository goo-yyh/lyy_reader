# 表达式插槽

表达式插槽让 JSX 可以从字面文本切换到 JavaScript。它连接了静态标记与动态值。

## 核心行为

- JSX 开始与结束标签之间的普通内容会被当作静态字符串。如果直接写变量名，页面显示的会是变量名本身，而不是它引用的值。
- 花括号（`{}`）可以创建表达式插槽。花括号里的内容会按 JavaScript 处理，而不是被视为字符串。
- JSX 编译器不会替我们判断插槽中的业务逻辑是否合理；它只负责把内容转到编译后的 JavaScript。
- JSX 最终会变成 `React.createElement()` 函数调用，因此插槽里必须放**表达式**。如果放入语句，生成的 JavaScript 会出现语法错误。

关于语句与表达式的区别，可以参考 JavaScript 入门模块中的[“语句与表达式”](../12_javascript_primer/03_statements_vs_expressions.md)。

## JSX 中的注释

在 JSX 中添加注释时，需要先创建表达式插槽：

```jsx
const element = (
  <div>
    {/* Some comment! */}
  </div>
);
```

这里必须使用多行注释语法（`/* */`），不能直接使用单行注释（`//`）。因为 `//` 会把该行剩余内容全部注释掉，其中也包括关闭表达式插槽的 `}`。

![使用双斜线注释导致 JSX 无法工作的代码片段](../../images/01_fundamentals_06_01_code_snippet_with_a_double_slash_comment_not_working.png)

## 属性中的表达式插槽

同样的机制也可以用于动态属性值。

例如：

```jsx
const uniqueId = 'content-wrapper';

const element = (
  <main id={uniqueId}>
    Hello World
  </main>
);
```

花括号为 `id` 属性的值创建了表达式插槽，因此 React 会读取变量 `uniqueId`，而不是把 `"uniqueId"` 当作固定字符串。

这段 JSX 会编译为：

```js
const element = React.createElement(
  'main',
  {
    id: uniqueId,
  },
  'Hello World'
);
```

作为对比，如果 `id` 是固定值，就不需要表达式插槽：

```jsx
const element = (
  <main id="content-wrapper">
    Hello World
  </main>
);

const compiledElement = React.createElement(
  'main',
  {
    id: "content-wrapper",
  },
  'Hello World'
);
```

属性值需要动态计算时，可以在插槽中使用任何合法 JavaScript 表达式，而不仅限于变量：

```jsx
const userEmail = 'sumeet@thegreat.com';

const element = (
  <main id={userEmail.replace('@', '-')}>
    Hello World
  </main>
);

// Will get compiled as:
const compiledElement = React.createElement(
  'main',
  {
    id: userEmail.replace('@', '-'),
  },
  'Hello World'
);
```

**编译代码时，表达式不会被求值。** `userEmail.replace('@', '-')` 会在运行时把字符串变为 `"sumeet-thegreat.com"`，但 JSX 编译阶段只会原样复制 `{` 与 `}` 之间的代码，并不会调用函数。

这就是**编译时**与**运行时**的区别：

- 编译时：代码进入浏览器之前的转换过程。
- 运行时：转换后的 JavaScript 在浏览器中真正执行。

### 类型转换

运行时，React 会在把表达式插槽中的值传给属性时，根据需要进行类型转换。

例如，下面两个元素效果相同：

```jsx
// This works:
<input required="true" />

// And so does this!
<input required={true} />
```

第一个 `required` 是字符串 `"true"`，第二个是布尔值 `true`。生成 HTML 时，布尔值会按属性规则处理。

数值属性也可以传字符串或数字：

```jsx
// ✅ Valid
<input type="range" min="1" max="20" />
// ✅ Valid
<input type="range" min={1} max={20} />
```

> 布尔属性的简写
>
> HTML 允许只写属性名来表示真值：
>
> ```html
> <input required>
> ```
>
> JSX 也支持同样的简写，下面两个元素等价：
>
> ```jsx
> <input required />
> <input required={true} />
> ```
>
> 为了减少歧义，这里更推荐显式写成 `required={true}`。
>
> 原因在于，JavaScript 对象中“只写键名”的含义并不是把值设为 `true`：
>
> ```js
> const name = 'Spot';
> const dog = { name };
>
> console.log(dog);
> → { name: 'Spot' }
> ```
>
> 在对象字面量中，`{ name }` 等价于 `{ name: name }`，而不是 `{ name: true }`。
>
> JSX 同时具有 HTML 与 JavaScript 的特征。站在 HTML 角度，`required` 自然表示 `true`；站在 JavaScript 角度，只写名称又像是在引用同名变量。显式写出 `required={true}` 可以避免初学者误解，也能让意图更清楚。
