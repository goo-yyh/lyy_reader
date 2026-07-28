# Flow Layout

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/09-flow-layout

说到布局，CSS 更像是一组小语言的集合，而不是一门单一统一的语言。

每个 HTML 元素都会通过某个布局算法来计算布局。这些算法被称为 *“布局模式”*，总共有 7 种不同模式。

本课程会介绍其中几种布局模式，包括 Positioned layout、“Flexible Box” layout（也就是 Flexbox）和 Grid layout（也就是 CSS Grid）。不过现在，我们先关注 *Flow layout*。

Flow layout 是默认布局模式。到目前为止我们看到的一切都使用了 Flow layout。一个没有应用 CSS 的普通 HTML 文档，会完全使用 Flow layout。

我喜欢把 Flow layout 想象成 “Microsoft Word” 布局算法。它本来就是为文档类型的布局设计的。

Flow layout 中有两类主要元素：

- 块元素：
  
  比如标题、段落、页脚、旁注。它们是组成页面的内容块。
- 行内元素：
  
  比如链接，或者一段加粗文本。一般来说，行内元素用于高亮文本片段，或者块容器内部的元素。

每个 HTML 标签都有一个默认类型。`<div>` 和 `<header>` 是块元素，`span` 和 `<a>` 是行内元素。

我们可以用 `display` 属性切换任意特定元素：

```css
/* Transform a particular <a> tag from `inline` to `block`: */
a.nav-link {
  display: block;
}
```

（还有第三个值 `inline-block`，它像是前两种类型的融合。我们会在本节课后面学习它。）

`block` 和 `inline` 与前面讨论的方向相对应，这并不是巧合。在 flow layout 中，块元素沿块方向堆叠，行内元素沿行内方向堆叠。

不过它不只是方向问题。每个 `display` 值都有自己的行为和规则。我们逐个来看：

## 行内元素不想惹麻烦

如果你曾经试过调整行内元素的位置或尺寸，可能会被一堆不起作用的 CSS 属性搞糊涂。

例如，下面这段代码不会产生任何效果：

```css
strong {
  height: 2em;
}
```

你可以把行内元素想象成随波逐流的人。它们不想越界，不想给任何人添麻烦。它们就像有礼貌的晚宴客人，会老老实实坐在分配给自己的位置上。

你 *可以* 用 `margin-left` 和 `margin-right` 在行内方向上移动它们，因为这会在 *行内* 方向推动元素；但你不能给它设置 `width` 或 `height`。从布局角度看，行内元素在哪里就是哪里，我们能做的事情并不多。

> 替换元素
>
> 这个规则有一个例外：*替换元素*。
>
> 替换元素是指嵌入了“外部”对象的元素。包括：
>
> - <img />
> - <video />
> - <canvas />
>
> 这些元素在技术上都是行内元素，但它们很特殊：它们 *可以* 影响块布局。你可以给它们明确尺寸，或者添加一些 `margin-top`。
>
> 该如何理解这件事？我有一个小技巧。我喜欢假装它是一个位于行内包裹层里的外部对象。当你给它传入宽度或高度时，你是在把这些属性应用到 *外部对象* 上。行内包裹层本身仍然随流排列。

## 块元素不分享

当你把一个块级元素放到页面上时，它的内容盒会贪婪地扩展，填满所有可用的水平空间。

一个标题也许只需要 150px 就能容纳它的文字，但如果你把它放进一个 800px 宽的容器，它就会扩展到 800px 宽。

```html
<style>
  h2 {
    border: 2px dotted;
  }
</style>

<h2>
  Hello World
</h2>
```

如果我们强制它缩小到刚好容纳文字的最小尺寸呢？可以使用特殊的宽度关键字 `fit-content`*：

```html
<style>
  h2 {
    width: fit-content;
    border: 2px dotted;
  }

  .box.red {
    width: 50px;
    height: 25px;
    background: red;
  }
</style>

<h2>
  Hello World
</h2>
<div class="box red"></div>
```

尽管第一行还剩下很多空间，红色盒子还是会出现在标题下方。`h2` *不想* 分享任何行内空间。

换句话说，`display: block` 的元素会沿块方向堆叠，不管它们自身尺寸是多少。

## 行内元素有“魔法空间”

在 [盒模型课程](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/04-the-box-model) 中，我们学过几种增加元素周围空间的方式：改变内容尺寸、添加 padding、加粗 border，或者增加 margin。

不过，行内元素有点狡猾。

下面是一个固定尺寸为 300×300 像素的图片，放在一个普通 div 里。用浏览器 devtools 看一看这个图片和它的 div：

![Cat licking itself](../../images/02_rendering_logic_i_08_01_cat_licking_itself.jpg)

你会注意到一个奇怪现象…… 图片本身占用了正确的尺寸，300×300，但父元素高度略大一点：

图片高 300px，但父 `<div>` 高 306px。多出来的这几个像素从哪来的？？不是 padding，不是 border，也不是 margin……

这个额外“魔法空间”的原因是，浏览器会把行内元素当作排版内容来处理。对于文字来说，留一点额外空间是合理的，这样段落里的行不会挤得太紧。

有两种方式可以修复这个问题：

1. 把图片设置为
  
  display: block
  
  —— 如果你注意到这个问题，很可能这些图片并没有穿插在文本中，所以把它们显示为块元素是合理的。
2. 把包裹 div 的
  
  line-height
  
  设置为
  
  0
  
  ：

![A screenshot of the developer tools, showing how `line-height: 0` fixes the problem](../../images/02_rendering_logic_i_08_02_a_screenshot_of_the_developer_tools_showing_how_line_height_0_fixes_the_problem.png)

这个空间和每行高度成比例，所以如果把行高降到 0，这个“魔法空间”就会消失。因为我们的容器里不包含任何文字，这个属性不会有其他影响。

### 行内元素之间的空隙

行内元素还有另一种无关的额外间距。看看这个例子，注意 3 张图片之间存在空隙：

```html
<img
  src="https://courses.joshwcomeau.com/cfj-mats/placekitten-100.jpg"
  width="100"
  alt="Cat photo"
/>
<img
  src="https://courses.joshwcomeau.com/cfj-mats/placekitten-100.jpg"
  width="100"
  alt="Cat photo"
/>
<img
  src="https://courses.joshwcomeau.com/cfj-mats/placekitten-100.jpg"
  width="100"
  alt="Cat photo"
/>
```

这个空隙来自 **元素之间的空白字符**。如果我们把 HTML 压缩到图片之间没有任何换行或空白字符，这个问题就会消失：

```html
<!--
  This is exactly the same HTML,
  but without any whitespace
-->
<img
  src="https://courses.joshwcomeau.com/cfj-mats/placekitten-100.jpg"
  width="100"
  alt="Cat photo"
/><img
  src="https://courses.joshwcomeau.com/cfj-mats/placekitten-100.jpg"
  width="100"
  alt="Cat photo"
/><img
  src="https://courses.joshwcomeau.com/cfj-mats/placekitten-100.jpg"
  width="100"
  alt="Cat photo"
/>
```

这是因为 HTML 对空白是 *敏感的*，至少在一定程度上是这样。浏览器无法区分段落中用于分隔单词的空白，和我们为了缩进 HTML、保持可读性而添加的空白。

该如何解决这个问题？事实证明，这个问题是 Flow layout 特有的。其他布局模式，比如 Flexbox，会完全忽略空白。所以最简单的做法是切换容器，让它使用 Flexbox。我们会在 [Module 4](https://courses.joshwcomeau.com/css-for-js/04-flexbox/01-hello-world) 系统学习 Flexbox。

## 行内元素可以换行

行内元素还有一个相当重要的技巧：它们可以换行。

这个段落包含一个跨多行的 `<strong>` 标签：

This is a paragraph with **some very bolded words in it**.

和块元素不同，行内元素可以生成盒子以外的形状*。Firefox 准确地展示了这种情况：

![screenshot of Firefox devtools showing a highlighted box wrapping around a line.](../../images/02_rendering_logic_i_08_03_screenshot_of_firefox_devtools_showing_a_highlighted_box_wrapping_around_a_line.png)

这有助于解释为什么某些 CSS 属性不能用于行内元素。给这样的形状增加垂直 margin，到底应该意味着什么呢？

值得注意的是，它仍然被视为“一个形状”。如果我们添加 border，会发现并不会得到两个离散矩形，而是一个矩形被切成两半后重新摆放：

```html
<style>
  strong {
    border: 2px solid;
  }
</style>

<p>
  This is a paragraph with <strong>some very bolded words in it</strong>.
</p>
```

**我喜欢把它想象成寿司卷。** 我们有一长条文本，它会被切成一口大小的多行，然后呈现出来。

## inline-block 是怎么回事

Flow layout 中最令人困惑的东西之一，是 Frankenstein 式的 `display: inline-block` 值。说实话，我试了好几次才真正理解它是什么、如何工作。

**我现在是这样理解它的：** `inline-block` 元素是一个可以被放进行内上下文中的块级元素。你知道 *“披着羊皮的狼”* 这个说法吗？我们可以把 `inline-block` 看作 *“穿着行内外衣的块”*。

从布局角度看，它会被当作行内元素处理。我们可以把它放到段落中间，而不会彻底破坏布局。但在 *内部*，它的行为更像一个块元素。

来看一个例子：

```html
<style>
  strong {
    color: white;
    background-color: red;
    width: 100px;
    margin-top: 32px;
    text-align: center;
  }

  strong:hover {
    transform: scale(1.2);
  }
</style>

<p>
  <strong>Warning:</strong> Alpaca may bite.
</p>
```

**试着移除 `display: inline-block` 声明，看看差别。**

在这个例子中，我们把 `<strong>` 设置为 inline-block。因为这个标签现在暗中成了块级元素，它可以访问 CSS 的 *完整宇宙*。通常，`width` 和 `margin-top` 这类属性对行内元素没有效果，但它们 *会* 对 inline-block 元素生效。

就它 *自己的* CSS 声明而言，我们实际上把 `strong` 元素变成了块元素。但从 *段落* 的角度看，它仍然是行内元素。段落会把它当作行内元素，沿行内方向和文本排在一起。

从很多方面看，`inline-block` 让我们鱼和熊掌兼得。它集两者之长！好得有点不真实！

不过不出所料，这里有个坑。

### Inline-block 不会换行

有人说，所有建筑师最终都会设计一把椅子。类似地，许多前端开发者最终都会构建一个花哨的链接组件。在我的博客上，我曾经用过这个漂亮的 hover 效果：

Hello World

Hello World

（把鼠标悬停在 “Hello World” 文本上即可看到效果。）

这个效果只会在大屏幕上显示，而且只在 hover 时显示（不是 focus）。对于无法触发它的人，这里有一段录屏：

这是一个很酷的效果，但它依赖 `clip-path` 这类 CSS 属性，而这些属性不能用于行内元素。为了让它工作，我们需要切换到 `display: inline-block`。

**inline-block 的最大缺点是：** 它会禁用换行。

这看起来可能不是什么大代价，但考虑一下如果我们把它用于较长链接文本会发生什么：

![A comparison of inline-block and inline links. The inline-block causes a 2-line paragraph to split awkwardly across 3 lines](../../images/02_rendering_logic_i_08_04_a_comparison_of_inline_block_and_inline_links_the_inline_block_causes_a_2_line_paragraph_to_split_awkwardly_across_3_lines.png)

因为链接不能换行，它会迫使 *整个链接* 移到下一行，造成一个尴尬的空隙。

你可能会想选择特别短的链接文本来避免这个问题，但那会是个错误；描述性的链接文本对 [可访问性](https://www.a11yproject.com/posts/2019-02-15-creating-valid-and-accessible-links/) 很重要。因此，我们应该只在链接不属于段落的一部分时使用这类效果（例如导航链接）。

> 构建这个链接效果
>
> 如果你好奇这个效果是怎么做出来的，我们会在课程后面学习如何构建类似效果（它是 [Module 9 的一个练习](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08.04-exercises#rising-nav-link)，使用 [`clip-path` 属性](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08-clip-path)）。
