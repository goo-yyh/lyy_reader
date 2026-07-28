# 常规流布局

一份普通 HTML 文档本身就有布局。在没有浮动、绝对定位，也没有 Flexbox 或 Grid 格式化上下文时，盒子会参与**常规流（normal flow）**。

常规流包含两套紧密相关的格式化系统：

- 块级盒沿块轴一个接一个排列。
- 行内级盒与文本沿行内轴组成行盒，并可以换到新行。

`display` 属性既控制元素在兄弟元素之间的外部角色，也控制它如何布局子元素。熟悉的单关键字值其实是两部分行为的简写：

- `display: block` 表示外部是块级盒，内部内容使用流式布局。
- `display: inline` 表示外部是行内级盒，内部内容使用流式布局。
- `display: inline-block` 表示外部是行内级盒，内部为内容建立一个 flow-root。

现代的多关键字语法可以显式写出这些组合，例如 `display: inline flow-root` 或 `display: inline flex`。

## 块级盒会另起一行

普通块级盒从新行开始。行内尺寸为 auto 时，它会伸展并使用包含块中的可用空间：

```html
<style>
  h2 {
    border: 2px dotted;
  }
</style>

<h2>Hello World</h2>
<p>The paragraph starts on the next line.</p>
```

这并不意味着块元素拥有 `width: 100%`。它的初始宽度是 `auto`；普通流中的块尺寸算法会在填充可用空间时，把外边距、边框和内边距一起纳入计算。

块级盒可以使用由内容决定的宽度，却仍然保持块级身份：

```html
<style>
  h2 {
    width: fit-content;
    border: 2px dotted;
  }

  .swatch {
    width: 50px;
    height: 25px;
    background: tomato;
  }
</style>

<h2>Hello World</h2>
<div class="swatch"></div>
```

即使标题旁边还留有行内空间，色块仍会从下一行开始。`width` 改变盒子的尺寸；外部 display 类型决定兄弟元素能否共享一行。

## 非替换行内盒跟随文本流

`<span>`、`<em>`、`<strong>`、`<a>` 等元素默认是行内元素。非替换行内盒会参与一行文字的排版：

```html
<p>
  Read the <strong>important words</strong> before continuing.
</p>
```

它的若干尺寸规则与块布局不同：

- `width` 和 `height` 不适用于非替换行内盒。
- 块轴外边距不会改变行布局。
- 行内轴上的外边距、内边距和边框会在行内产生空间。
- 块轴上的内边距和边框会被绘制出来，却不会推开相邻行，因此可能与上、下方内容重叠。

```css
strong {
  width: 12rem;          /* no effect */
  height: 4rem;          /* no effect */
  margin-block: 2rem;    /* no effect on line layout */
  padding-inline: 0.3em; /* affects inline spacing */
}
```

这种行为让强调文本和链接可以装饰一段文字，而不必把每个短语都变成独占一行的矩形。

## 替换行内元素

有些元素展示的内部内容会由外部对象或内置绘制表面替代。常见例子包括 `<img>`、`<video>` 和 `<canvas>`。

这些元素默认仍是行内级元素，但它们的自然尺寸和宽高比会参与尺寸计算，`width` 和 `height` 也适用于它们：

```html
<p>
  Product demo:
  <video controls width="320" poster="demo-poster.jpg">
    <source src="demo.webm" type="video/webm" />
    <source src="demo.mp4" type="video/mp4" />
    Your browser does not support embedded video.
  </video>
</p>
```

`<video>` 可以位于行内格式化上下文中，同时拥有 320px 的实际宽度。它也参与行盒对齐，默认通常对齐到文字基线。

## 行内媒体下方的空隙

行内图片下方有时会留出一小条空隙：

![Cat licking itself.](../../images/02_rendering_logic_i_08_01_cat_licking_itself.jpg)

这不是 margin，也不是 padding。行内替换元素默认会把底边与文字基线对齐，而行盒会在基线下方为 “g”“p” 等字母的下伸部分预留空间。

应当根据媒体的角色选择修复方式：

```css
/* A standalone image should participate as a block. */
.hero-image {
  display: block;
  max-inline-size: 100%;
}

/* An icon inside text should remain inline and align deliberately. */
.inline-icon {
  vertical-align: middle;
}

/* Suitable only for a wrapper that will never contain text. */
.media-only {
  line-height: 0;
}
```

对于独立插图，设为 `display: block` 最直接；对于嵌在文本中的图标，应保留行内身份，并显式选择合适的 `vertical-align`。

## 行内盒之间的空白

HTML 中的空白会成为文本。行内元素之间的换行和缩进通常会折叠成一个单词空格：

```html
<img src="cat.jpg" width="100" alt="Cat resting" />
<img src="cat.jpg" width="100" alt="Cat resting" />
<img src="cat.jpg" width="100" alt="Cat resting" />
```

可见间隙取决于字体，不能把它当作可靠的布局尺寸。删除源码空白也会删除间隙，但会损害可读性：

```html
<img src="cat.jpg" width="100" alt="Cat resting" /><img src="cat.jpg" width="100" alt="Cat resting" /><img src="cat.jpg" width="100" alt="Cat resting" />
```

对于一组并列项目，应该使用能够显式声明间距的布局模式：

```html
<style>
  .gallery {
    display: flex;
    gap: 8px;
  }
</style>

<div class="gallery">
  <img src="cat.jpg" width="100" alt="Cat resting" />
  <img src="cat.jpg" width="100" alt="Cat resting" />
  <img src="cat.jpg" width="100" alt="Cat resting" />
</div>
```

只包含空白的文本节点不会成为 Flex 项，而 `gap` 给出了清晰、可控的间距值。

## 行内内容可以跨行分片

行内元素可以跟随周围文本一起换行：

```html
<style>
  strong {
    border: 2px solid;
  }
</style>

<p>
  This paragraph contains <strong>a long emphasized phrase that may wrap onto another line</strong>.
</p>
```

浏览器会为同一个行内盒创建多个片段，每个占用的行中各有一段。

![Developer tools highlighting the fragments of a wrapped inline box.](../../images/02_rendering_logic_i_08_03_screenshot_of_firefox_devtools_showing_a_highlighted_box_wrapping_around_a_line.png)

即使绘制盒被拆成多个片段，它仍然是同一个 DOM 节点。这也是普通行内内容无法用单一固定 `width` 或 `height` 描述的原因之一。

## `inline-block` 是不可分割的行内内容

`inline-block` 把行内外部角色和 flow-root 内部布局结合在一起。它像单词一样位于行内，却接受盒子尺寸和块轴间距：

```html
<style>
  .warning-label {
    display: inline-block;
    width: 8rem;
    margin-block: 0.5rem;
    padding: 0.25rem 0.5rem;
    color: white;
    background: firebrick;
    text-align: center;
  }
</style>

<p>
  <strong class="warning-label">Warning</strong>
  Alpacas may bite.
</p>
```

代价在于，inline-block 是一个**不可分割的行内级盒**。浏览器可以把整个盒子移到下一行，却不能把盒子自身拆到两行中。

![Comparison showing how a long inline-block link creates an awkward line break.](../../images/02_rendering_logic_i_08_04_a_comparison_of_inline_block_and_inline_links_the_inline_block_causes_a_2_line_paragraph_to_split_awkwardly_across_3_lines.png)

因此，`inline-block` 适合较短的徽标、胶囊标签和控件，却不适合正文中的长链接。描述性链接文字应当保留，并让普通行内链接自然换行；不要只为迁就视觉效果而缩短有意义的标签。

更完整的说明可以参考 [MDN 的常规流块布局与行内布局指南](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Display/Block_and_inline_layout)。

## 练习

判断每条规则的效果：

```css
.one {
  display: inline;
  width: 10rem;
  margin-block: 2rem;
}

.two {
  display: inline;
  width: 10rem;
}

.three {
  display: inline-block;
  width: 10rem;
  margin-block: 2rem;
}
```

假设 `.one` 和 `.three` 是 `<span>`，`.two` 是 `<img>`。

### 解答

- `.one` 仍是非替换行内盒。它的 `width` 不适用，块轴外边距也不会改变行布局。
- `.two` 是替换行内元素。10rem 宽度会生效；除非其他规则改变其外部 display 类型，否则它仍在行内对齐。
- `.three` 是不可分割的行内级盒。宽度和四向外边距都会生效，但盒子不能跨两行拆分。
