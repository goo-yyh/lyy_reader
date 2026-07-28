# 排版

Source: https://courses.joshwcomeau.com/css-for-js/00-recap/07-typography

Web 设计师在学习如何为 Web 做设计时，通常会被告知：文本是最重要的部分。把页面上的文本移除，页面就完全无法使用了。图片、颜色或样式不一定有同样的影响。

CSS 给了我们很多可以调节页面文本的“旋钮”，后面课程会深入讲解。现在，我们先覆盖文本样式的基础知识。

> **这只是开始！**
>
> 友情提醒：这个模块只是一个快速回顾。课程后面会对其中很多概念讲得 *深入得多*！
>
> 例如，[Module 6](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/01-introduction) 会专门讨论排版和图片，我们会更系统地学习如何在 Web 上设置文本样式。

## 字体族

可以使用 `font-family` 属性改变所使用的字体：

```css
font-family: Arial;
```

之所以叫 “family（族）”，是因为每种字体都包含多个字符集。例如 “Roboto” 包含 12 个独立集合：6 种字重，每种字重又有 2 个变体（常规和斜体）：

![Several different font weights and styles, shown stacked](../../images/01_fundamentals_recap_07_font_examples.png)

有一些“Web 安全字体”。这些字体预装在所有主流操作系统上，例如 Arial、Times New Roman、Tahoma。

字体族有不同风格。最常见的两种是：

- Serif
- Sans-serif

“Serif（衬线）”是笔画末端的小装饰。衬线字体在印刷媒介中非常常见，但在 Web 上相对少一些（它们通常会营造出更精致、更有年代感的观感）。

![Close-up showing a serif on a letter](../../images/01_fundamentals_recap_07_serifs.jpg)

如果愿意，我们可以告诉操作系统：针对某个类别，使用它的 *默认字体*，例如：

```html
<style>
  p {
    /* Try changing me to 'serif' or 'monospace'! */
    font-family: sans-serif;
  }
</style>

<p>I am some sample text!</p>
```

通过传入一个 *类别* 而不是具体字体，操作系统会使用该类别下的默认系统字体。例如，指定 `sans-serif` 时，Windows 11 会使用 “Segoe UI”，而 macOS Ventura 会使用 [SF Pro](https://developer.apple.com/fonts/)。

如果你希望网站/应用看起来更像所在平台的“原生”界面，这会很有用。但通常来说，我们希望拥有自己的品牌感！这可以通过 *Web 字体* 实现。

### Web 字体

Web 字体是我们在 CSS 中加载的自定义字体，让我们可以使用自己喜欢的任意字体。例如，Airbnb 内部开发了一套名为 “Cereal” 的字体，并在 Web 和原生应用中统一使用。

我们会在[后面的课程](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/08-web-fonts)深入探索这个概念。**现在只需要知道：** 我们可以在 HTML 里放入一段代码片段，当用户访问网站/应用时，它会把这个自定义字体下载到用户设备上。

例如，如果想使用 Google Fonts 托管的 [Roboto](https://fonts.google.com/specimen/Roboto)，它会提供类似下面的代码片段：

```html
<link rel="preconnect" href="https://fonts.gstatic.com">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet">
```

这段 HTML 会让我们可以在 CSS 中使用这个 Web 字体。用法如下：

```css
font-family: 'Roboto', Arial, sans-serif;
```

使用 Web 字体时，通常会把字体名称放在引号里，比如 `'Roboto'`。严格来说，只有字体名包含多个单词时才必须这么做，但这是一个值得采用的约定，可以明确表示它指的是自定义 Web 字体。

这里我还指定了多个用逗号分隔的字体。这叫做 *字体栈（font stack）*。思路是：浏览器会使用列表中第一个可用的字体。如果 Roboto 不可用（例如下载失败，或者耗时太久），就改用 Arial。如果用户设备上也没有 Arial，则退回到系统默认的 sans-serif 字体。

请注意，在生产环境中，为了获得最佳性能并满足 GDPR 合规要求，你很可能希望自托管 Web 字体。课程后面会讲如何做到这一点。

## 常见文本格式

Microsoft Word 或 Google Docs 这类文字处理软件提供了很多文本格式化方式，CSS 也继承了其中一些约定。

我们重点看最常见的 3 种格式：

- 粗体
- 斜体
- 下划线

这一节会介绍如何在 Web 上实现它们。

### 粗体文本

可以使用 `font-weight` 属性创建粗体文本：

```css
font-weight: bold;
```

它也支持从 1 到 1000 的数字系统，让我们可以更精确地控制字重：

```css
/* Light, thin text*/
font-weight: 300;

/* Normal text */
font-weight: 400;

/* Heavy, bold text */
font-weight: 700;
```

字体字重的默认值是 `400`，`bold` 关键字对应 `700`。

如果我们只提供单一字重，浏览器会尽力通过加粗字符来模拟粗体。通常来说，这个效果并不算 *好*。我们会在 [Module 6](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/08-web-fonts#faux-bolds-and-italics) 里学习更多相关内容。

### 斜体文本

面对面交流时，我们会使用各种非语言线索来表达意思。强调就是其中一个重要工具。

在 Web 上，强调通常通过让文字倾斜来表示。倾斜的文字暗示这些词被“加强”了语气。

可以用下面这条声明应用斜体：

```css
font-style: italic;
```

和粗体类似，浏览器也可以通过把字符倾斜来模拟斜体。不过，为了获得最佳效果，我们应该提供真正的斜体字符集。

### 带下划线的文本

在 Web 上，下划线有非常明确的含义：它们通常表示链接。

因此，我们不应该为了视觉效果或强调重要性而随意使用下划线。这会让用户困惑。

话虽如此，并不是 *所有* 链接都需要下划线。例如，网站页头里的导航链接很少带下划线，但从它们的呈现方式上，用户仍然能明显看出它们是链接。

可以用 `text-decoration` 属性切换元素是否带下划线：

```css
/* remove underlines from navigation links: */
nav a {
  text-decoration: none;
}
```

### 样式与语义

CSS 可以改变文本的视觉呈现，但不会影响标记的语义含义。想表达语义，我们需要使用专门的 HTML 标签。

`<strong>` HTML 标签用于表达某个元素非常重要或紧急，例如 “**Warning: Product may explode if shaken**”。

`<em>` HTML 标签用于表达强调，就像我们在句子中强调某个词一样，例如 “these pretzels are making me *thirsty*.”

**语义很重要，因为不是所有人都能看到视觉样式。** 出于各种原因，有些人会使用屏幕阅读器等辅助技术（用合成语音读出文本的软件）来浏览 Web。比如，当我们使用 `<em>` 标签时，合成语音会像真人一样强调对应的音节！

话虽如此，这一点主要适用于网站上的“文案”，也就是文本内容。对于 UI 元素，我们不必完全遵循同样的规则。例如，我们可能希望让输入框的 `<label>` 变粗，这完全可以只用 CSS 实现，而不需要使用 `<strong>` 标签。

> **`<b>` 和 `<i>` 呢？**
>
> 在有 `<strong>` 和 `<em>` 之前，我们使用 `<b>`（表示 *bold*）和 `<i>`（表示 *italic*）。HTML5 引入语义化标记时，这两个标签曾被废弃。
>
> 不过几年之后，这两个标签又不再被废弃，并被赋予了新的语义含义：
>
> - `<b>` 用于吸引用户注意某段文本，但 *不* 暗示它紧急或重要。
> - `<i>` 用于标记“不属于当前语境”的内容，例如外来词，或小说中角色的内心想法。
>
> **坦白说：** 我自己很少使用 `<b>` 和 `<i>`。我不知道为什么要让用户注意某个并不重要的东西，也不太清楚 `<i>` 标签的语义收益到底是什么。
>
> 使用语义化 HTML *确实* 很重要，课程中也会看到很多例子。我的个人看法是：我更愿意把精力放在影响更大的事情上。

## 对齐

另一个来自文字处理软件的问题：如何调整文本对齐方式？

可以使用 `text-align` 属性让字符在水平方向上移动：

```html
<p class="left">
  This paragraph uses the default “left” alignment.
</p>
<p class="right">
  This one, meanwhile, pops over to the other side! It flips the default behaviour.
</p>
<p class="center">
  Finally, we end in the middle.
</p>
```

`text-align` 也能对齐其他元素，比如图片。不过一般来说，我们会用别的工具处理这类任务。`text-align` 应该主要留给文本使用。

> **语言方向**
>
> 这个例子假设我们正在渲染英语这类从左到右的语言。在支持阿拉伯语或希伯来语这类从右到左语言的国际化产品中，应用对齐样式时需要格外谨慎。
>
> 我们会在[下一个模块](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/03-cardinality)学习更多相关内容。

## 文本转换

可以使用 `text-transform` 属性调整文本的格式：

```css
/* RENDER WITH ALL CAPS */
text-transform: uppercase;

/* Capitalize The First Letter Of Every Word */
text-transform: capitalize;
```

既然可以直接修改 HTML，为什么还要使用 `text-transform`？建议使用 CSS，是为了保留“原始”的大小写形式。

将来，我们可能希望撤销 ALL-CAPS 的效果。如果当初修改的是 HTML，就必须找到并改掉每一个实例。但如果用 CSS 实现，只需要移除一条声明！

## 间距

可以用两种方式调整字符间距。

1. 使用 `letter-spacing` 属性调整字符之间的水平间距。
2. 使用 `line-height` 属性调整行与行之间的垂直距离。

```html
<style>
 /* Try tweaking these properties! */
 h3 {
 letter-spacing: 3px;
 }

 p {
 font-size: 1rem;
 line-height: 1.5;
 }
</style>

<h3>About Us</h3>
<p>
  The Lumen Group was founded in 1984 in Berlin, Germany. We create purposeful products for the next generation of leaders and executives, luminaries and visionaries of tomorrow.
</p>
```

`line-height` 有点特殊，因为它接收的是一个 *无单位数字*。这个数字会乘以元素的 `font-size`，计算出实际行高。

例如，假设我们有下面这段 CSS：

```css
p {
  font-size: 2rem;
  line-height: 1.5;
}
```

可以通过字体大小（2rem）乘以 line-height（1.5）来计算每一行的实际高度，得到 3rem。

默认情况下，浏览器提供的行高出奇地小。在 Chrome 中，默认值是 `1.15`；在 Firefox 中，是 `1.2`。

这些默认值会产生非常紧凑的文本行，对于有阅读障碍或视力较弱的人来说可能很难阅读。**为了符合可访问性指南，正文文本的最低 line-height 应该是 1.5。** 这来自 [WCAG 1.4.12, Text Spacing guidelines](https://www.w3.org/WAI/WCAG21/Understanding/text-spacing.html)。

```css
p {
  line-height: 1.5;
}
```

也可以传入其他单位类型（例如像素、rem），但我建议始终使用这个无单位数字，这样 line-height 就会始终跟随元素的字体大小一起缩放。

> **小心 JSX！**
>
> 如果你使用 JSX 和 React，这里有一个容易踩坑的点。
>
> 如果你在 React 中使用行内样式，可能已经习惯写这样的代码：
>
> ```jsx
> function SomeComponent() {
>   return (
>     <p style={{ fontSize: 18 }}>
>       Hello World
>     </p>
>   );
> }
>
> // Turns into the HTML:
> // <p style="font-size: 18px">
> ```
>
> 在这个例子中，我们把元素的 `font-size` 设置为 `18px`。但我们并没有指定 `px` 单位：React 会自动帮我们补上，让我们的生活轻松一点。
>
> **不过，这套逻辑不适用于 line-height。** 对于 line-height，无单位值是合法的，所以 React 不能假设你想使用像素。
>
> 在这个例子中，行高不是 24px，而是 *正常值的 24 倍*：
>
> ```jsx
> export default function SomeComponent() {
>  return (
>  <p style={{ lineHeight: 24 }}>
>       Hello World
>  </p>
>  );
> }
> ```
>
> 要解决这个问题，你可以把值指定成字符串（`lineHeight: '24px'`），但更好的方案是算一下比例，然后使用无单位值：
>
> ```jsx
> export default function SomeComponent() {
>   return (
>     <p style={{ lineHeight: 1.5 }}>
>       Hello World
>     </p>
>   );
> }
> ```
>
> 如果想进一步了解为什么在 `line-height` 中使用像素不是个好主意，可以阅读我的博客文章：[“The Surprising Truth about Pixels and Accessibility”](https://www.joshwcomeau.com/css/surprising-truth-about-pixels-and-accessibility/)。
