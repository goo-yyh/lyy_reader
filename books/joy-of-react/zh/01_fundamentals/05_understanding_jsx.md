# 谅解 JSX

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02-jsx

在最后一课,我们看到如何创造一个 React 使用平面元素, 每天 JavaScript.

在现实中,很少有开发者以这种方式创建元素. 使用专门的语法更常见一些 *JSX*.

这是同样的例子,但使用 JSX 改为 JavaScript:

而不是写 `React.createElement`,我们使用 HTML- 喜欢创建语法 React 元素。

**Why do we use JSX?** 从这个小例子可能不明显,但随着我们积分的增加,越来越清楚的是, JSX 只是比较容易阅读。

记得我是怎么提到的吗? React 元素可以形成树状结构,就像 HTML 元素吗? 当我们设定“儿童”参数时, React 元素到另一个 React 键。

在实践中,我们经常在树结构中发现 React 代码。 举个例子,用简单的 JavaScript:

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

很难看,对不对? 同样的例子是 JSX:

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

无论什么原因 HTML- 就像语法 更容易我们的大脑处理。 读之更美,写之更美.

> 为什么是括号?
>
> 从上面的例子来看, JSX 在括号中,像这样:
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
> 这样做纯粹是为了格式化目的。 它让我们可以推 JSX 转到下一行。
>

>
> 如果我们想,我们可以跳过括号 并保持它的"内线",像这样:
>
> ```jsx
> const element = <nav id="main-nav">
>   <ul>
>     (List items removed, for brevity)
>   </ul>
> </nav>;
> ```
>
> 这完全正确,但读起来有点困难;事情并不那么“直线”。 所以,这是公约在 React 来推动 JSX 并用括号确保它正确工作。
>
> 这个把戏就算在外也可以用 JSX/React。括号可用于改进格式,例如:
>
> ```js
> const friendlyGreeting = (
>   "Totally valid way to format things!"
> );
> ```

## 编译 JSX 输入 JavaScript

如果我们尝试运行这个 JSX 浏览器中的代码,我们会得到一个错误。 JavaScript 发动机不懂 JSX他们只理解 JavaScript因此,我们需要"将我们的代码编译成简单的 JS.

这通常是一个建设步骤的一部分, 使用巴贝尔这样的工具;我们稍后会更多地谈论这个问题。

**Here's the important thing to understand for now:** 那个 JSX 我们写作被转换成 `React.createElement`。当我们的代码在用户的浏览器中运行时,所有 JSX 我们被困在了外头 只剩下一个 JS 文件已嵌入 `React.createElement` 电话

> “翻译”与“编译”
>
> 转换过程 JSX 输入方便浏览器 JS 有时被称为“翻译”,而不是“汇编”。 这些术语是同义词,还是有区别?
>
> 那边 *is* 区别,但在我看来, 区别并不真正重要。 你可以把它们当作同义词。 在此课程中,我将只使用"编译".
>
> 如果你好奇,你可以在这里读到更多的区别:
>

>
> 在正式的计算机科学语言中,"编译"一般是指将人可读代码转换为机可读代码的过程.
>
> 例如,一个编译器可能会使用像Python这样的高层次语言,然后将其转换成"机器代码",低层次的指令,在我们看来,这些指令看起来像是胡言乱语:
>
> ```
> // An example of machine code, courtesy of Wikipedia:
>    6      5     5     5     5      6 bits
> [  op  |  rs |  rt |  rd |shamt| funct]  R-type
> [  op  |  rs |  rt | address/immediate]  I-type
> [  op  |        target address        ]  J-type
> ```
>
> 相比之下,"译文"一词一般是指取一种高级语言,将其转化为另一种高级语言. 例如,我们可能"传送" JavaScript 进入Python。
>
> 因此,如果我们想要真正严格和有恋童癖,哪个词更适合 JSX → JS 变换?
>
> 很难说! 浏览器不懂 JSX但他们明白 JS,所以我们肯定得到 "关闭到金属" 当我们处理 JSX我们使它更不易人读 更易机器读
>
> 另一方面,大多数 React 开发者能够理解 JS 程序生成的代码。 读起来有点难,但这不是胡言乱语。 当一个Python开发者将其应用编译为机器代码时,他们绝对无法理解输出.
>
> 记住:我们在谈论的是正式的计算机科学术语. 对我们大多数人来说,"编译"没有那么精确的定义. 我认为,当大多数开发者使用“编译”一词时, 我们真的只是在谈论把代码从一种形式转换到另一种形式。
>
> 为此,我更喜欢使用"编译"一词. 我们大多数人都会理解我们"拼凑"的意思 JSX 改为: JS",这是最重要的事情.

> 文件扩展名和 JSX
>
> 在上面的操场,文件被命名为 `index.js`. 几个学生问:文件不应该被命名 `index.*jsx*`,因为它不是一个“纯粹” JS 档案?
>
> 提供一点上下文: React,包含 JSX 必须使用 `.jsx` 文件扩展名。 我们就是这样对编译者说:“嘿! 这个文件有些 JSX ,需要编译成 JS.”
>
> 结果有点烦人 还有一件事需要思考, 发展过程中的一点摩擦。 添加/ 移动时必须重命名文件 JSX 有点痛!
>
> 因此,规则被放宽了。 这些天,我们可以包括 JSX 在一个 `.js` 文档,而且一切都会完美地工作*。 编译者假定任何 `.js` 文件可以包含 JSX.
>
> 现在,一些开发者 *prefer* 继续使用 `.jsx` 扩展名,以澄清哪些文件实际包含 JSX如果你愿意的话 绝对欢迎你这么做 两种方法都很好

## 跳过 React 导入?

让我们再看看这个代码片段:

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

首先,我们输入 `React`但是我们没有在任何地方使用它... 是吗? 我们能省略一下吗?

事实上,我们 *are* 使用 React 导入! 收拾一下这里发生的事

我们整理完之后 JSX,我们留下以下代码:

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

当 JSX 已编译为 plain JS,依赖本身是清楚的。 那个 `<p>` 标记变为一个 `React.createElement` 打电话!  It乎? 由 JSX.

在以前的版本中, React如果你忘记包括 React 导入 :

错误 : React 未定义

这个错误消息给初学者造成了很多混乱. 大部分的教程都掩盖了 JSX 实际上是可行的。 所以,如果你不明白这一点 `<p>` 变成 `React.createElement('p')`,您不会知道这个错误信息是什么, 或怎样修复它。

这对初学者来说 是个常见的绊脚石 React 团队决定花一些时间看看 如何改善事物。 他们想出了一个非常聪明的解决方案!

与 React 17号, React 团队引入了一个新的“JSX 变压器”,由Babel和其他编译器使用。 基本上,这是 *automatically injects the import* 在建设过程中。

例如,假设我们有这个代码:

```jsx
const element = (
  <p id="hello">
    Hello World!
  </p>
);
```

利用现代 JSX 变压器,将编译为:

```jsx
import { jsx as _jsx } from 'react/jsx-runtime';

const element = _jsx(
  'p',
  { id: 'hello' },
  'Hello World!'
);
```

注意,我们的原始代码 *didn't* 包括该导入语句。 它被编译器自动包含.

`_jsx` 是一个精致的优化版本 `React.createElement`。它包括一些快捷键,当我们使用某些 React 特征如裂缝或门户. 否则,它做同样的事情 `React.createElement`: 它创造了一个 React 键。

所以,这些天,我们 *don't* 必须导入 React编辑 JSX 编译器会为我们解决这个问题.

不过,我个人继续进口 React 当我工作的时候 JSX部分是旧习惯很难打破 部分是我们仍然 *do* 需要导入 React 为了使用许多 React 特征,如钩子(深度包括在模块2和模块3中)。 总是进口 React我知道每当我需要它的时候 它都会在那里
