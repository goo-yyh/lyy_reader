# 与 HTML

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02.02-differences-from-HTML

JSX 看起来像 HTML,但有一些根本的区别。 在这个课中,我们将挖掘这些差异。

**Note: Please don't feel like you have to memorize all these rules right now!** 幸运的是, React 当我们犯这些错误时,引导我们朝着正确方向是相当好的。 注意开发者控制台,不需要记住这些规则.

> 测试你的知识!
>
> 我想你已经对彼此的区别有很好的理解 HTML 和 JSX?
>
> 你当然可以 [jump to the next lesson](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02.03-fix-the-converter),这是一个迷你游戏,测试你对这个话题的知识。 如果你玩得开心,你可以跳过这个课!
>
> - 修正转换器

## 保留词

JavaScript 有一个 [couple dozen](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#reserved_words) "保留词". 保留词是具有内置功能的关键词. 因为他们已经做了一些事情 我们不能用在我们的身上 JSX.

例如:

```jsx
const while = 10;
```

如果我们运行这个代码, 我们会得到一个语法错误,因为 `while` 是一个保留词。 用于这样的“循环”:

```js
let count = 5;

while (count > 0) {
  console.log('Countdown:', count);
  count -= 1;
}
```

因为 JSX 被改造为 JS我们不能用任何保留词 JSX- 这是一个问题,因为 HTML 属性有时与 JavaScript 保留词。

考虑一下 JSX:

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

如果我们把它汇编成 JavaScript我们会发现我们用两个保留词:

- (单位:千美元)
- 类

为了解决这场冲突 React 使用这两个词的细微变化:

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

具体而言:

- (单位:千美元)
  
  改为:
  
  html 用于
- 类
  
  改为:
  
  类Name

我们做这种精神转变是一件很不幸的事,但不需要太长的时间来调整!

> 这似乎工作,虽然.
>
> 如果你真的尝试使用 `for` 和 `class` 在你身边 JSX你会得到友好的警告 React 框架,但你不会得到任何错误。 事实上,一切似乎都很好!
>
> 事实是,在这种特殊情况下,没有与保留言论的冲突. 但在其他情况下,你可能会遇到大问题。 为了安全,你不应该用 `for` 或 `class` 在你身边 JSX.
>

>
> 更具体一点: `for` 和 `class` 当我们使用它们时,工作很好 *native* HTML 元素,但如果我们尝试在自定义组件上使用它们,我们遇到了问题。
>
> 您可以看到一个由此产生的语法错误的例子 [in this CodeSandbox](https://codesandbox.io/s/class-and-for-9ul99?file=/src/App.js).
>
> 我们还没讨论过定制组件或道具,所以如果你不明白这里发生的事情,请放心. 如果你真的好奇为什么 `for` 和 `class` 可能带来问题, 书签这个课程 并回来 当你完成模块。 希望到那时会更有意义!

## 自关闭标签

HTML 这是一个相当松散的鹅的语言。 例如,这是完全有效的 HTML:

```html
<div>
  <p>This paragraph is opened… but never closed.
  <p>We're omitting the closing tags!
</div>
```

段落标记不能嵌入. 浏览器足够聪明,可以发现第一段必须在第二段开始前结束,它会自动插入 `</p>` 为你,类似于如何 JavaScript 引擎可以为您插入缺失的分号。

JSX 有点湿的毯子 我们绝对需要关闭我们打开的每一个标签:

```jsx
const element = (
  <div>
    <p>These paragraphs are valid.</p>
    <p>They include the closing tags.</p>
  </div>
);
```

在HTML5中,某些元素没有关闭标记. 例如, `img` 标签不能有孩子,所以不需要关闭:

```html
<img
  alt="A friendly kitten"
  src="/images/kitten.jpg"
>
```

我们 JSX 编译器不会喜欢这个 我们需要明确关闭这个标签。 我们可以用一个"自我关闭"的标签来做:

```jsx
const element = (
  <img
    alt="A friendly kitten"
    src="/images/kitten.jpg"
  />
);
```

(这个自闭语法, `<img />`,来自早先版本的 HTML这在现代没有必要 HTML,但依然有效,许多开发者出于习惯继续使用. )

## 区分大小写标签

HTML 是一种对大小写不敏感的语言。 事实上,这是很多年前常见的 HTML 将全部写入:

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

JSX与此相反,对案件有敏感认识。 我们的标记必须是小写:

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

这种限制可能看起来是任意的,但有一个很好的理由: JSX 编译器使用标记的大小写来判断它是否是"原始的"(部分) DOM)或自定义组件。 等我们学到更多 [learn about components](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/03-components).

## 区分大小写属性

内 JSX我们的属性需要“驼笼”吗?

例如,这是有效的 HTML:

```html
<video
  src="[video omitted]"
  autoplay="true"
>
```

内 JSX,我们需要利用“自动游戏”中的“p”,因为“自动”和“游戏”是不同的词:

```jsx
const element = (
  <video
    src="[video omitted]"
    autoPlay={true}
    //  ^ Capital “P”
  />
);
```

(我还切换到使用表达槽, `{true}`,而不是把它作为弦。 这比平常略多一点 React,虽然这两个选项都将奏效。 )

很难分辨一个属性是否包含多个词,特别是如果英语不是您的第一语言! 幸运的是,如果犯错,在开发工具中会得到一个有用的警告.

```html
import React from 'react';
import { createRoot } from 'react-dom/client';

const element = (
  <video
    src="[video omitted]"
    autoplay={true}
  />
);

const container = document.querySelector('#root');
const root = createRoot(container);
root.render(element);
```

需要"骆驼卡塞德"的其他属性包括:

- 单击
  
  →
  
  点击
- 选项卡
  
  →
  
  选项卡Index
- 中风
  
  →
  
  中风 Dasharray
  
  (这个是特别针对SVG的)

> 数据与 ARIA 属性保持其破折叠
>
> 属性的"骆驼笼"有两个例外: 数据属性和 ARIA 属性。
>
> 例如,这是有效的 JSX:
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
> 未使用数据属性 *that* 经常在 React,但它们可以帮助为自动测试贴标签元素。 ARIA 属性被屏幕阅读器等辅助技术用来改善我们的应用程序的可访问性.

## 内嵌样式

内 HTML,则 `style` 属性允许我们对指定的元素应用一些内在样式:

```html
<h1 style="font-size: 2rem;">
  Hello World!
</h1>
```

内 JSX, `style` 取一个对象 :

```jsx
const element = (
  <h1 style={{ fontSize: '2rem' }}>
    Hello World!
  </h1>
);
```

> 双括号?
>
> 可能有点奇怪,我们需要两套小括号 为什么我们不能这样写?
>
> ```jsx
> const element = (
>   <h1 style={ fontSize: '2rem' }>
>     Hello World!
>   </h1>
> );
> ```
>

>
> 你会记得 [the last lesson](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02.01-expression-slots) 我们用尖括号注射 JavaScript 表达到我们 JSX。例如,我们可以使用这样的尖括号:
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
> 因为... `style`我们希望通过一个包含 CSS 我们要设置的属性及其值:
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
> 与其创建变量来持有这些样式,我们往往会把对象本身直接弹入 JSX 表达式槽 :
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
> 我们需要两组尖括号:
>
> 1. 外部集在 JSX,以持有 JavaScript 表达式
> 2. 内置组合创建 JavaScript 对象,它持有我们的 CSS 声明

全体 CSS 属性写在“骆驼案件”。 每个破折号都改为:

- 背景资料
  
  变成
  
  背景选项
- 边框下色
  
  变成
  
  边框颜色

对于销售商前缀,如 `-webkit-font-smoothing`我们利用第一个字母: `**W**ebkitFontSmoothing`.

还有, React 将自动应用 `px` 确定后缀 CSS 属性。 例如:

```jsx
<div
  style={{
    width: 200, // Equivalent to `width: 200px`
    paddingTop: 8, // Equivalent to `padding-top: 8px`
  }}
>
```

当心那些默认使用无单位值的属性,例如 `flex` 或 `lineHeight`.

例如,此代码将产生线条: *twenty times taller* 而非默认值,而非高20px的行 :

```jsx
<p
  style={{
    lineHeight: 20, // Equivalent to `line-height: 20`
  }}
>
```

虽然这是在 React 尽可能使用无单位值, 如果您愿意, 您可以绝对使用全单位 !

```jsx
<p
  style={{
    width: '200px',
    paddingTop: '8px',
  }}
>
```

> 内在风格不好吗?
>
> 你可能听说内线风格不应该被使用. 他们是逃生舱,就像 `!important`,并且只应在特殊情况下作为最后手段。
>
> 我个人同意 我们不应该把内衣风格当作我们的 *primary* 但我认为很多情况下 内在风格才是出路 这是 *especially* 真实的现代 CSS 和 CSS 变量。
>
> 虽然这并非课程的重点, 但我们会看到一些例子来展示 CSS 变量可用于 React影响巨大
