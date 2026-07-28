# JSX 的空白字符陷阱

下面介绍 JSX 中一个很常见的陷阱。

假设粗体文字与数字之间没有显示空格：预期是 `returns: 123`，结果却变成了 `returns:123`。

要理解原因，可以先看这段 JSX 编译后的 JavaScript：

```js
const element = React.createElement(
  'div',
  {},
  React.createElement(
    'strong',
    {},
    'Days until Santa returns:'
  ),
  daysUntilSantaReturns
);
```

这个 `<div>` 有两个子节点：`<strong>` 元素和变量 `daysUntilSantaReturns`。

再次强调：**JSX 不会编译成 HTML，而会编译成 JavaScript。** 这段 JavaScript 执行后只创建两个 HTML 节点：

- 一个包含文字的 `<strong>` 元素。
- 一个表示数字 123 的文本节点。

两者之间没有任何空白节点，因此内容会紧挨在一起。

**如何修复？** 最常见的方式是在花括号中显式加入一个空格字符：

```jsx
<div>
  <strong>Days until Santa returns:</strong>
  {' '}
  {daysUntilSantaReturns}
</div>
```

编译结果如下：

```js
const element = React.createElement(
  'div',
  {},
  React.createElement(
    'strong',
    {},
    'Days until Santa returns:'
  ),
  ' ',
  daysUntilSantaReturns
);
```

`{' '}` 初看可能像是临时补丁，但它实际上明确区分了“有语法意义的空格”与“只用于源码缩进的空白”。

原因可以这样理解：

- Web 中的空白字符有两种用途：

  - 在句子中的单词之间产生可见空格。
  - 作为缩进，让源码更易读。
- 处理 HTML 或 JSX 的工具必须判断每个空白究竟属于哪一种用途。
- HTML 通常会把连续空白和换行折叠为一个可见空格。这有时很方便，有时却会干扰布局。
- 例如，三个本应紧密排列的图片，在普通内联布局中可能因为源码换行而出现空隙。
- 具体结果也取决于布局算法。Flexbox 会像 JSX 编译器一样忽略元素间的缩进空白。
- 因此，`{' '}` 是一种明确声明：这里的空白属于句子内容，不是源码缩进。

下面的 HTML 展示了三个并排图片之间可能出现的空隙：

```html
<style>
  img {
    height: 75px;
    border: 1px solid;
  }
</style>

<div>
  <img
    alt=""
    src="https://sandpack-bundler.vercel.app/img/architecture-christian-perner.jpg"
  />
  <img
    alt=""
    src="https://sandpack-bundler.vercel.app/img/architecture-grant-lemons.jpg"
  />
  <img
    alt=""
    src="https://sandpack-bundler.vercel.app/img/architecture-hugo-sousa.jpg"
  />
</div>
```

> 交给 Prettier 处理
>
> **Prettier** 是 JavaScript 生态中广泛使用的自动格式化工具。它遵循常见代码约定，并统一项目排版。
>
> Prettier 了解 JSX 的空白字符规则，会在需要时自动补上 `{' '}`。
>
> [Prettier 参考章节](../13_tools_of_the_trade/13_prettier.md)会介绍如何把它加入项目。
