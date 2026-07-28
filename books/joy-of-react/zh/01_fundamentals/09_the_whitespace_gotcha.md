# 找到白空间了

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02.04-whitespace

让我们来谈谈最常见的"gotchas"与 JSX.

举个例子:

注意到粗体文字和数字之间没有空格吗? 代替 `returns: 123`,显示为: `returns:123`.

为了了解为什么会这样 让我们考虑一下 JSX 编译为 JavaScript:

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

我们 `<div>` 有两个孩子, `<strong>` 标签和 `daysUntilSantaReturns` 变量。

记住 **JSX doesn't compile to HTML, it compiles to JavaScript.** 当它 JavaScript 被执行,它只会创建和附加 2 HTML 节点 :

- 页:1
  
  <strong>
  
  标记带有一些文字。
- 数字的文本节点
  
  123
  
  .

**So how do we fix it?** 最常见的解决方案是增加一个单一的白空间字符,在卷曲的括号中:

```jsx
<div>
  <strong>Days until Santa returns:</strong>
  {' '}
  {daysUntilSantaReturns}
</div>
```

这是如何编译的:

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

我承认,当我第一次学会这个把戏时,我认为这是 *really hacky*我希望, React 团队将修复这个错误, 并让它处理白空间的方式与 HTML 当然

不过,我逐渐意识到, 这种行为实际上比虫子还多。

师便打.

视频摘要

- 在网络上,白空间有两个不同的目的:
  
  - 它在句子中的单词之间创建语法空间字符
  - 它起到缩进的作用,以提高开发者的代码可读性
- 任何处理工具 HTML 或 JSX 需要找出如何解释每个白空间字符。 它应该是一个空间,还是缩进?
- 内 HTML,每个白空字符(与新行字符!)将产生一个单一的可见空间. 在某些情况下,这对我们有利,但在其他情况下,却妨碍我们。
- 例如,假设我们有3幅意为并排的图像(见下文代码操场). 默认 HTML 将使他们之间有单一的空白字符。
- 这也取决于布局算法. 内 Flexbox,浏览器会忽略所有白空间和缩进,就像 JSX 编译器.
- 那个 JSX 添加的诡计
  
  {' '}
  
  因此,可能没有感觉那么黑 我们用这种方法向编译器表示一个白空间字符本意是一个语法空间,而不是缩进.

> 视频跳过 。

这是录像上的三幅画面:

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

> 让 Pretier 格式
>
> 在过去几年里,一个叫做“格式化”的工具 **Prettier** 已经拿走了 JavaScript 社区受到风暴袭击。
>
> Prettier是一个可以自动为我们格式化我们的代码的工具. 它有观点,并遵循大多数议员使用的惯例。 JavaScript 开发者。
>
> **Here's the good news:** 普雷蒂埃知道这个白色空间 并且会自动添加 `{' '}` 需要的时候给我们提供白空间
>
> 在这个课程平台上,我已经将Pretier纳入代码操场. 您可以点击图标或使用“ 保存” 键盘快捷键触发它 。
>
> 在此课程的晚些时候,我们将学习如何在自己的项目中使用Pretier. 你当然可以 [check it out now 👀](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/04-prettier) 如果你好奇的话!
