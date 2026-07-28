# 排版

排版承载了界面中的大部分信息，也会显著影响可读性。CSS 控制字体选择、字重、样式、对齐、大小写和间距，而 HTML 负责表达内容的语义。

本节会建立这些基础概念，并说明视觉选择需要满足的可访问性约束。

## 字体族

可以使用 `font-family` 属性改变所使用的字体：

```css
font-family: Arial;
```

字体族会把相关的字体面归为一组。例如 Roboto 可以提供多种字重，每种字重再分别包含正体和斜体：

![Several different font weights and styles, shown stacked](../../images/01_fundamentals_recap_07_font_examples.png)

没有任何具体字体能保证存在于所有设备上。字体栈会依次列出首选字体族，并在末尾提供 `serif`、`sans-serif` 或 `monospace` 等通用回退族。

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

传入通用字体族而不是具体字体时，浏览器会从该类别中选择可用的系统字体。实际字体取决于操作系统、浏览器、语言和已安装字体。

通用字体族既能提供可靠回退，也能让界面更接近所在平台的原生观感。需要特定视觉识别时，可以加载 *Web 字体*。

### Web 字体

Web 字体是由浏览器下载、而不是预先假定已安装在用户设备上的字体资源。它可以通过 `@font-face` 声明，也可以由字体服务加载。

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

生产环境需要有意识地选择自托管还是字体服务。自托管可以直接控制缓存、子集化和第三方请求；字体服务可能让交付更简单。性能和隐私取决于实际字体文件、缓存头、请求流程以及适用要求。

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

这个属性也接受 1 到 1000 的数字值：

```css
/* Light, thin text*/
font-weight: 300;

/* Normal text */
font-weight: 400;

/* Heavy, bold text */
font-weight: 700;
```

`normal` 对应 `400`，`bold` 对应 `700`。静态字体只能使用实际提供的字体面；可变字体则可能支持一段连续的字重范围。

如果请求的字体面不存在，浏览器可能会合成更粗的外观。提供真实字体面能得到更可预测的字形和间距；`font-synthesis` 属性可以控制是否允许合成。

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

**语义很重要，因为不是每个人都能感知视觉样式。** 辅助技术可以向用户传达重要性和强调关系，但具体朗读方式会因屏幕阅读器和语音设置而异。

话虽如此，这一点主要适用于网站上的“文案”，也就是文本内容。对于 UI 元素，我们不必完全遵循同样的规则。例如，我们可能希望让输入框的 `<label>` 变粗，这完全可以只用 CSS 实现，而不需要使用 `<strong>` 标签。

> **`<b>` 和 `<i>` 呢？**
>
> `<b>` 和 `<i>` 仍然是有效的 HTML 元素，但它们并不表示“重要”和“强调”：
>
> - `<b>` 用于吸引用户注意某段文本，但 *不* 暗示它紧急或重要。
> - `<i>` 用于标记“不属于当前语境”的内容，例如外来词，或小说中角色的内心想法。
>
> 应当根据内容含义选择元素；如果变化只是视觉效果，则使用 CSS。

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

`text-align` 会影响块容器中的行内内容，包括文字和行内图片，但不会移动块元素本身。如果界面同时支持从左到右和从右到左书写，在能够表达设计意图时应优先使用 `start`、`end` 等逻辑值。

> **语言方向**
>
> 这个例子假设内容采用英语这类从左到右的语言。国际化产品应使用真实语言测试对齐、标点和双向混排内容，不要把 `left` 和 `right` 当作普遍适用的阅读方向。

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

`line-height` 的初始值是 `normal`，实际使用值取决于字体和浏览器。对于正文，无单位的 `1.5` 左右通常是合适的起点，但仍应结合实际字体、行宽和语言进行测试。

WCAG 1.4.12 并不要求作者必须设置 `line-height: 1.5`。它要求当用户把文本间距覆盖为指定值时，内容仍然可用，其中包括把行高设为字体大小的 1.5 倍。无单位行高会随每个元素自身的字体大小缩放，因此通常更有韧性。

```css
p {
  line-height: 1.5;
}
```

`line-height` 也接受长度和百分比，但无单位值通常是更有韧性的默认选择：后代会继承这个数字，再用自己的字体大小进行计算。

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
> 在这个例子中，行框高度不是 24px，而是 *元素字体大小的 24 倍*：
>
> ```jsx
> export default function SomeComponent() {
>   return (
>     <p style={{ lineHeight: 24 }}>
>       Hello World
>     </p>
>   );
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
