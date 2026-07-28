# JSX 与 HTML 的差异

JSX 看起来很像 HTML，但两者存在一些根本差异。本节会逐一说明。

**不必现在就背下所有规则。** 写错时，React 通常会在开发者控制台给出明确提示。理解原因并知道如何查看警告，比死记硬背更重要。

## 保留字

JavaScript 有[数十个保留字](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#reserved_words)。它们是语言内置的关键字，已经具有特定功能，因此不能当作普通变量名使用。

例如：

```jsx
const while = 10;
```

这段代码会触发语法错误，因为 `while` 是保留字，用于编写 `while` 循环：

```js
let count = 5;

while (count > 0) {
  console.log('Countdown:', count);
  count -= 1;
}
```

JSX 最终会转换成 JavaScript，因此也要避开 JavaScript 保留字。问题在于，某些 HTML 属性名恰好与保留字重合。

例如：

```jsx
const element = (
  <div>
    <label for="name">
      Name:
    </label>
    <input
      id="name"
      class="fun-input"
    />
  </div>
);
```

这段 JSX 使用了两个保留字：

- `for`
- `class`

为避免冲突，React 使用了稍有不同的名称：

```jsx
const element = (
  <div>
    <label htmlFor="name">
      Name:
    </label>
    <input
      id="name"
      className="fun-input"
    />
  </div>
);
```

具体对应关系是：

- `for` 改为 `htmlFor`
- `class` 改为 `className`

刚开始需要主动转换，熟悉后通常会形成习惯。

> 为什么直接写 `for` 和 `class` 似乎也能工作？
>
> 在原生 HTML 元素上使用 `for`、`class` 时，React 会给出友好警告，但页面看起来往往仍能正常工作。
>
> 这是因为在这一特定场景中并不会立即产生语法冲突；然而，把同名 prop 传给自定义组件时可能出现问题。为了保持一致并避免隐患，JSX 中应始终使用 `htmlFor` 和 `className`。
>
> 例如，自定义组件可能会在函数参数中解构 prop；`{ class }` 无法绑定名为 `class` 的变量，因为 `class` 是 JavaScript 关键字。统一使用 React 的 `className` 和 `htmlFor`，还能避免无效 DOM 属性警告，并让原生元素与包装组件保持一致。

## 自闭合标签

HTML 的语法相对宽松。例如，下面是合法 HTML：

```html
<div>
  <p>This paragraph is opened… but never closed.
  <p>We're omitting the closing tags!
</div>
```

段落不能互相嵌套，因此浏览器能推断出第一个 `<p>` 必须在第二个 `<p>` 开始前结束，并自动补上 `</p>`。这与 JavaScript 引擎有时会自动补分号类似。

JSX 要求更加严格：每个开始标签都必须闭合。

```jsx
const element = (
  <div>
    <p>These paragraphs are valid.</p>
    <p>They include the closing tags.</p>
  </div>
);
```

HTML5 中，有些元素本来就没有结束标签。例如 `<img>` 不能包含子元素，因此普通 HTML 可以这样写：

```html
<img
  alt="A friendly kitten"
  src="/images/kitten.jpg"
>
```

JSX 编译器仍要求显式闭合，可以使用自闭合语法：

```jsx
const element = (
  <img
    alt="A friendly kitten"
    src="/images/kitten.jpg"
  />
);
```

`<img />` 这种自闭合写法来自较早的 HTML 规范。现代 HTML 不要求这样写，但它仍是合法语法；在 JSX 中则是必需的。

## 标签区分大小写

HTML 不区分标签大小写。很多年前，全部使用大写标签还很常见：

```html
<MAIN>
  <HEADER>
    <H1>Hello World!</H1>
  </HEADER>
  <P>
    This HTML is so loud!
  </P>
</MAIN>
```

JSX 区分大小写。原生 HTML 标签必须使用小写：

```jsx
const element = (
  <main>
    <header>
      <h1>Hello World!</h1>
    </header>
    <p>
      This HTML is so loud!
    </p>
  </main>
);
```

这项限制并非随意设定。JSX 编译器会通过首字母大小写区分原生元素与自定义组件：小写名称表示 DOM 原生元素，大写名称表示自定义组件。[组件章节](../01_fundamentals/12_components.md)会进一步解释这一规则。

## 属性区分大小写

JSX 中，大多数多词属性使用“驼峰命名法”（camelCase）。

例如，下面是合法 HTML：

```html
<video
  autoplay="true"
>
```

在 JSX 中，`auto` 与 `play` 是两个单词，因此需要把第二个单词首字母大写：

```jsx
const element = (
  <video
    autoPlay={true}
    //  ^ Capital “P”
  />
);
```

这里也把字符串 `"true"` 改成了表达式插槽中的布尔值 `{true}`。两种写法通常都能工作，但布尔值更符合 React 惯例。

一个属性是否由多个单词组成，有时并不直观。写错时，开发者控制台通常会给出建议：

```jsx
import React from 'react';
import { createRoot } from 'react-dom/client';

const element = (
  <video
    autoplay={true}
  />
);

const container = document.querySelector('#root');
const root = createRoot(container);
root.render(element);
```

其他需要改为驼峰形式的属性包括：

- `onclick` → `onClick`
- `tabindex` → `tabIndex`
- `stroke-dasharray` → `strokeDasharray`（用于 SVG）

> `data-*` 与 `aria-*` 属性保留连字符
>
> 驼峰命名规则有两类重要例外：data 属性与 ARIA 属性。
>
> 下面是合法 JSX：
>
> ```jsx
> const element = (
>   <button
>     data-test-id="close-dialog-button"
>     aria-label="Close dialog"
>   >
>     <img alt="" src="/icons/x.svg" />
>   </button>
> );
> ```
>
> data 属性可以为自动化测试等场景提供元素标识。ARIA 属性则向屏幕阅读器等辅助技术提供语义信息，从而改善应用的无障碍体验。

## 内联样式

HTML 的 `style` 属性接收 CSS 字符串：

```html
<h1 style="font-size: 2rem;">
  Hello World!
</h1>
```

JSX 中的 `style` 接收 JavaScript 对象：

```jsx
const element = (
  <h1 style={{ fontSize: '2rem' }}>
    Hello World!
  </h1>
);
```

> 为什么有两层花括号？
>
> 下面这种只有一层花括号的写法为什么不成立？
>
> ```jsx
> const element = (
>   <h1 style={ fontSize: '2rem' }>
>     Hello World!
>   </h1>
> );
> ```
>
> [上一节](../01_fundamentals/06_expression_slots.md)介绍过，花括号用于在 JSX 中创建 JavaScript 表达式插槽：
>
> ```jsx
> const avatarSrc = '/images/avatar.png';
>
> const element = (
>   <img
>     alt="user avatar"
>     src={avatarSrc}
>   />
> );
> ```
>
> 而 `style` 需要接收一个包含 CSS 属性和值的对象：
>
> ```jsx
> const customStyles = {
>   fontSize: '2rem',
>   fontWeight: 'bold',
> };
>
> const element = (
>   <h1 style={customStyles}>
>     Hello World!
>   </h1>
> );
> ```
>
> 如果不单独声明变量，也可以直接把对象写进表达式插槽：
>
> ```jsx
> const element = (
>   <h1 style={{
>     fontSize: '2rem',
>     fontWeight: 'bold',
>   }}>
>     Hello World!
>   </h1>
> );
> ```
>
> 因此需要两层花括号：
>
> 1. 外层花括号创建 JSX 表达式插槽。
> 2. 内层花括号创建保存 CSS 声明的 JavaScript 对象。

标准 CSS 属性名使用驼峰命名法：去掉连字符，并把后一个单词首字母大写。

- `background-position` 变为 `backgroundPosition`
- `border-bottom-color` 变为 `borderBottomColor`

大多数带厂商前缀的属性还要把前缀首字母大写，例如 `-webkit-font-smoothing` 对应 `WebkitFontSmoothing`；`ms` 是保持小写的例外。CSS 自定义属性则保留带连字符的写法，并使用字符串键：

```jsx
<div style={{ '--accent-hue': 280 }} />
```

对于部分 CSS 属性，React 会自动给数值添加 `px`：

```jsx
<div
  style={{
    width: 200, // Equivalent to `width: 200px`
    paddingTop: 8, // Equivalent to `padding-top: 8px`
  }}
/>
```

但要留意默认使用无单位数值的属性，例如 `flex` 和 `lineHeight`。

下面的代码会让行高变成默认值的 20 倍，而不是 20px：

```jsx
<p
  style={{
    lineHeight: 20, // Equivalent to `line-height: 20`
  }}
/>
```

React 社区经常在适用时使用无单位数值，但也完全可以显式写出单位：

```jsx
<p
  style={{
    width: '200px',
    paddingTop: '8px',
  }}
/>
```

> 内联样式一定不好吗？
>
> 内联样式不是完整的样式系统：它不能直接表达伪类、媒体查询、关键帧或共享选择器。这些职责通常更适合样式表或样式库。
>
> 对于运行时计算出的值，内联样式仍然很实用，尤其适合把 CSS 自定义属性传给样式表规则。应根据样式事实由谁拥有来选择工具，而不是把内联样式视为绝对正确或绝对错误。
