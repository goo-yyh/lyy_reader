# 块方向与行内方向

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/03-cardinality

Web 最初是为了展示互相链接的文档而构建的。很多 CSS 机制和术语都继承自印刷世界。

我们以一张写满文字的纸为例：

![A sheet of paper showing the lyrics to “The Fresh Prince of Bel-Air”, written across several paragraphs, with the title “Will's Story”.](../../images/02_rendering_logic_i_03_01_a_sheet_of_paper_showing_the_lyrics_to_the_fresh_prince_of_bel_air_written_across_several_paragraphs_with_the_title_will_s_story.png)

英语是一种从左到右书写的语言，也就是说，单词会从左到右并排放置。单个单词会组合成 *块*，比如标题和段落。

页面由一个个块构成，它们一个接一个垂直排列。当页面中添加一个新段落时，它会被插入到前一个块元素下方。

换句话说，英文文档有两个“方向”：页面由垂直排列的块组成，而块内部由水平排列的单词组成：

![The same page as earlier, but with animated annotations. Labels show the block direction (vertical) and the inline direction (horizontal).](../../images/02_rendering_logic_i_03_02_the_same_page_as_earlier_but_with_animated_annotations_labels_show_the_block_direction_vertical_and_the_inline_direction_horizontal.png)

![](../../images/02_rendering_logic_i_03_03_block_label.png)

![](../../images/02_rendering_logic_i_03_04_pink_box_1.png)

![](../../images/02_rendering_logic_i_03_05_pink_box_2.png)

![](../../images/02_rendering_logic_i_03_06_pink_box_3.png)

![](../../images/02_rendering_logic_i_03_07_pink_box_4.png)

![](../../images/02_rendering_logic_i_03_08_inline_label.png)

![](../../images/02_rendering_logic_i_03_09_purple_circle_1.png)

![](../../images/02_rendering_logic_i_03_10_purple_circle_2.png)

![](../../images/02_rendering_logic_i_03_11_purple_circle_3.png)

![](../../images/02_rendering_logic_i_03_12_purple_circle_4.png)

![](../../images/02_rendering_logic_i_03_13_purple_circle_5.png)

![](../../images/02_rendering_logic_i_03_14_purple_circle_6.png)

![](../../images/02_rendering_logic_i_03_15_purple_circle_7.png)

![](../../images/02_rendering_logic_i_03_16_purple_circle_8.png)

CSS 基于这个体系建立了自己的方向概念。它有块方向（垂直方向）和行内方向（水平方向）。

对于横排语言，可以用一个简单方式记住这两个方向：

- 块方向像积木块：它们会一个叠一个往上堆。
- 行内方向像人们排队：
  
  in-line
  
 ；他们会并排站着，而不是一个站在另一个上面。

![Illustration of people waiting in line, as if at a bank or store.](../../images/02_rendering_logic_i_03_17_illustration_of_people_waiting_in_line_as_if_at_a_bank_or_store.png)

> 在本课程中，我们会聚焦于横向书写的语言。Web 上纵向书写的语言相对少见；即使是传统上可以纵向书写的汉字文化圈语言（比如中文、日文、韩文），在 Web 上也经常采用横向书写。
>
> 我们也会主要关注像英语这样的从左到右语言。我们会顺带提到一些从右到左语言（比如阿拉伯语）的细节，但大部分内容不在本课程范围内。
>
> 你可以在 Jen Simmons 的这篇 [精彩文章](https://24ways.org/2016/css-writing-modes/) 中了解更多不同书写模式。

## 逻辑属性

前面我们学过 [“内置”样式](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/01-built-ins-and-inheritance) —— 也就是每个浏览器开箱自带、定义在 user-agent stylesheet 里的规则。

下面是 Chrome 中 `p` 标签的内置样式：

```css
p {
  display: block;
  margin-block-start: 1em;
  margin-block-end: 1em;
  margin-inline-start: 0px;
  margin-inline-end: 0px;
}
```

你可能以前没见过 `margin-block-start`，但你能根据上下文猜出它的含义吗？你能想出为什么 Chrome 选择使用这些属性，而不是标准的 `margin` 属性吗？

先自己想一想，然后点击按钮继续：

这些属性等价于 4 个方位：`margin-top`、`margin-bottom`、`margin-left` 和 `margin-right`。

`margin-block` 指的是垂直轴。`margin-block-start` 指顶部，因为块元素从上到下堆叠。类似地，`margin-inline-start` 指左边缘，因为 “inline” 是水平方向，而单词从左到右排列。

为什么要使用这些替代写法？因为并不是所有语言都是从左到右、从上到下的。如果你把浏览器语言切换为阿拉伯语，`margin-inline-start` 会把间距加到右侧而不是左侧，因为阿拉伯语是从右到左书写的语言。

这些替代属性被称为 *逻辑属性*。不只是 margin：padding、border、overflow 也都有对应的逻辑属性变体。

某些简写变体（例如 `margin-block`，而不是 `margin-block-start`）周围仍然有一些小问题，但我们看到的这些属性已经被 [所有主流浏览器支持](https://caniuse.com/css-logical-props)。

可以在 MDN 上进一步学习 [逻辑属性](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Logical_Properties)。

注意，此时我们讨论的纯粹是 *方向*。`display` 属性可以设置为 `block` 和 `inline` 并不是巧合，但 *我们现在还没有真正讨论这些值本身*；目前重要的是理解：内容会沿着块轴和行内轴组织，就像现实世界中的文档一样。

### 什么时候应该使用逻辑属性？

逻辑属性的目标是 *完全替代* 传统属性。未来，我们可能都会写 `margin-inline-start`，而不是 `margin-left`！

话虽如此，惯性很难克服。老实说，我还是会习惯性地去写 `margin-left`。😅

逻辑属性的主要卖点是 *国际化*。如果你希望产品同时支持像英语这样的从左到右语言，和像阿拉伯语这样的从右到左语言，使用逻辑属性可以省掉很多麻烦。

反对使用逻辑属性的主要理由是浏览器支持。先说清楚，逻辑属性的浏览器支持已经 [非常好](https://caniuse.com/css-logical-props) —— 截至本文写作时，98% 的设备都支持它们。但仍然存在一些明显缺口，包括 Internet Explorer 10 和 11、Opera Mini，以及相对较新的 Safari 版本。

在本课程中，我们会主要使用 `margin-left` 这类传统属性；但如果你正在启动一个新项目，我鼓励你尝试逻辑属性！
