# 理解 JSX

上一节使用普通 JavaScript 创建了一个 React 元素。

实际开发中，很少有人直接调用 `React.createElement` 来编写所有元素。更常见的做法是使用一种专门语法：**JSX**。

同一个例子改用 JSX 后，不再调用 `React.createElement`，而是用类似 HTML 的语法创建 React 元素。

**为什么要使用 JSX？** 在很小的例子中，差异可能不明显；随着标记结构增长，JSX 的可读性优势会越来越突出。

React 元素可以像 HTML 元素一样组成树形结构。使用 `React.createElement` 时，这意味着把另一个 React 元素传给元素的 `children` 参数。

真实应用中的元素树往往很深。下面先用普通 JavaScript 表示一段导航结构：

```js
const element = React.createElement(
  "nav",
  { id: "main-nav" },
  React.createElement(
    "ul",
    null,
    React.createElement(
      "li",
      null,
      React.createElement(
        "a",
        { href: "/" },
        "Home"
      )
    ),
    React.createElement(
      "li",
      null,
      React.createElement(
        "a",
        { href: "/archives" },
        "Archives"
      )
    )
  )
);
```

多层嵌套让这段代码很难快速理解。相同结构用 JSX 表示如下：

```jsx
// In JSX:
const element = (
  <nav id="main-nav">
    <ul>
      <li>
        <a href="/">
          Home
        </a>
      </li>
      <li>
        <a href="/archives">
          Archives
        </a>
      </li>
    </ul>
  </nav>
);
```

类似 HTML 的层级更符合人脑识别界面结构的方式，因此 JSX 通常更容易阅读和编写。

> 为什么要加圆括号？
>
> 上面的例子用圆括号包住 JSX：
>
> ```jsx
> const element = (
>   <nav id="main-nav">
>     <ul>
>       (List items removed, for brevity)
>     </ul>
>   </nav>
> );
> ```
>
> 圆括号只服务于排版，让 JSX 可以从下一行开始。
>
> 也可以省略圆括号，把开头保留在赋值语句同一行：
>
> ```jsx
> const element = <nav id="main-nav">
>   <ul>
>     (List items removed, for brevity)
>   </ul>
> </nav>;
> ```
>
> 这段代码完全合法，但各行不如前一种写法整齐。因此，React 代码通常会把多行 JSX 单独换行，并用圆括号保证语法正确。
>
> 这个排版技巧并不限于 React 或 JSX。例如，普通 JavaScript 字符串也可以这样写：
>
> ```js
> const friendlyGreeting = (
>   "Totally valid way to format things!"
> );
> ```

## 把 JSX 编译成 JavaScript

如果把 JSX 直接交给浏览器执行，会得到语法错误。JavaScript 引擎只认识 JavaScript，并不认识 JSX，因此需要先把 JSX 编译成普通 JavaScript。

这一步通常属于构建流程，由 Babel、SWC 或 TypeScript 等编译器完成。

当前最重要的事实是：JSX 会被转换成创建 React 元素的 JavaScript 函数调用。经典 JSX 转换会生成 `React.createElement`；现代自动转换则从 `react/jsx-runtime` 导入辅助函数。浏览器最终收到的是 JavaScript，而不是 JSX。

> “转译”与“编译”
>
> 把 JSX 转换为浏览器可执行 JavaScript 的过程，有时称为“转译”（transpiling），有时称为“编译”（compiling）。二者严格来说并不完全相同，但在这里可以视为近义词。
>
> 计算机科学中的“编译”通常指把人类可读的高级语言转换为机器可执行的低级代码。例如，编译器可能把高级语言转换成这样的机器指令：
>
> ```text
> // An example of machine code, courtesy of Wikipedia:
>    6      5     5     5     5      6 bits
> [  op  |  rs |  rt |  rd |shamt| funct]  R-type
> [  op  |  rs |  rt | address/immediate]  I-type
> [  op  |        target address        ]  J-type
> ```
>
> “转译”通常指从一种高级语言转换成另一种高级语言，例如把 JavaScript 转换成 Python。
>
> 如果严格区分，JSX → JavaScript 应该使用哪个词并不十分明确。浏览器不认识 JSX，却认识 JavaScript，因此转换后的代码更接近机器可执行形式；但转换结果仍是开发者可以阅读的高级语言，不像机器码那样难以理解。
>
> 日常开发中，“编译”往往只是泛指把代码从一种形式转换成另一种形式。下文统一使用“编译 JSX”这一说法。

> 文件扩展名与 JSX
>
> 示例文件名是 `index.js`。既然文件中包含 JSX，它是否必须命名为 `index.jsx`？
>
> React 早期确实要求包含 JSX 的文件使用 `.jsx` 扩展名，以便告诉编译器：“这个文件需要转换为 JavaScript。”
>
> 现在不同工具有不同约定。有些构建工具会解析 `.js` 中的 JSX，另一些则要求使用 `.jsx` 或显式配置。应遵循项目编译器、linter 和编辑器共同支持的约定。
>
> `.jsx` 可以明确标出含 JSX 的文件；`.js` 则能减少加入或移除 JSX 时的重命名。只要工具链支持并且项目内部保持一致，两种约定都合理。

## 可以省略 React 导入吗？

再看一次这段代码：

```jsx
import React from 'react';
import { createRoot } from 'react-dom/client';

const element = (
  <p id="hello">
    Hello World!
  </p>
);

const container = document.querySelector('#root');
const root = createRoot(container);
root.render(element);
```

第一行导入了 `React`，但源码中似乎没有显式使用它。这个导入可以省略吗？

在传统 JSX 编译方式下，代码实际上会使用这项导入。编译 JSX 后，结果如下：

```js
import React from 'react';
import { createRoot } from 'react-dom/client';

const element = React.createElement(
  'p',
  { id: 'hello' },
  'Hello World!'
);

const container = document.querySelector('#root');
const root = createRoot(container);
root.render(element);
```

`<p>` 被转换成了 `React.createElement` 调用，只是 JSX 源码把这项依赖隐藏了起来。

在早期 React 版本中，如果忘记导入 React，会看到：

`Error: React is not defined`

这条错误曾让很多初学者困惑。如果不知道 `<p>` 会变成 `React.createElement('p')`，就很难理解错误从何而来。

React 17 引入了新的“JSX 转换器”，由 Babel 等编译器使用。它会在构建过程中自动注入所需的导入。

假设源码是：

```jsx
const element = (
  <p id="hello">
    Hello World!
  </p>
);
```

使用现代 JSX 转换器后，会编译为：

```jsx
import { jsx as _jsx } from 'react/jsx-runtime';

const element = _jsx(
  'p',
  {
    id: 'hello',
    children: 'Hello World!',
  }
);
```

原始代码并没有导入 `_jsx`，这条语句由编译器自动加入。

`_jsx` 是面向编译器的 React 元素创建辅助函数。注意，元素内容会成为 props 对象中的 `children`；可选的第三个参数保留给元素的 key。

使用自动 JSX 转换时，仅仅编写 JSX 不需要在源码中保留 `React` 绑定。使用 React API 时仍需导入，例如 `import { useState } from 'react'`，或先 `import React from 'react'` 再调用 `React.useState`。应遵循项目的编译配置和统一导入风格。
