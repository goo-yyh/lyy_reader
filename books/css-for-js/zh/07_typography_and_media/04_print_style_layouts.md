# 打印样式布局

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/04-print-style-text

在网络早期,人们设想网站的风格会类似于书籍和杂志等印刷媒体. 这都是关于文件,而不是应用程序。

随着网络的成熟,它发展了自己的风格,这种风格可以用工具来遵循,如: Flexbox 和 Grid.

但是,如果我们 *want* 要在网络上创建打印样式的布局吗 ?

在这个课中,我们将重新讨论一些 CSS被遗忘的宝石 看看我们如何创造出书本风格的布局:

![Screenshot of a book-style layout, with 2 columns on separate bound pages](../../images/07_typography_and_media_04_01_screenshot_of_a_book_style_layout_with_2_columns_on_separate_bound_pages.png)

## 列布局

到目前为止,我们已经看到一些布局模式:

- 流量布局,"OG"布局算法.
- 定位布局,让我们定位基于锚的元素(无论是其内流位置,包含的块,还是视图).
- 软框(“2.Flexbox)布局,用于排列行或列中的元素.

为了实现这一目标,我们需要一个额外的布局模式: **Multi-Column Layout**.

这种布局模式是相当适合的,但它做了其他布局模式无法做的事情:自动将内容分成多个列,其方式允许母容器生长并相应收缩.

以下是一个例子:

尝试微调 `columns: 2` 改为: `columns: 3` 以更改列数。

这种布局模式真是不可思议。 注意它甚至可以将段落分出多个栏:

![Screenshot of the text above, with squares over each paragraph, showing how the third one is spread across multiple columns](../../images/07_typography_and_media_04_02_screenshot_of_the_text_above_with_squares_over_each_paragraph_showing_how_the_third_one_is_spread_across_multiple_columns.png)

如果我们想确保某个孩子不会像第三段那样被突破,我们可以通过下列声明这样做:

```css
p {
  break-inside: avoid;
}
```

这将阻止算法将一段分割成多个列:

![Screenshot of the text above, with squares over each paragraph: three in the first column, two in the second](../../images/07_typography_and_media_04_03_screenshot_of_the_text_above_with_squares_over_each_paragraph_three_in_the_first_column_two_in_the_second.png)

该算法的主要关注是将内容均匀分布,使所有列都达到相同的高度. 它的工作非常出色;每当增加新内容时,它都会重新评价,以找到理想的分布. 这种模糊的布局模式可以完成其他布局模式无法完成的事情.

## 浮点

让我们看看另一个布局算法!

浮标是...Flexbox 工具包。 在上世纪后期/上世纪十年代早期,浮点是所有的愤怒. 他们允许我们建立像侧边栏一样的共同UI元素.

他们的统治是短暂的,因为 Flexbox 为解决这类问题提供了更优雅的解决办法。 现在 CSS Grid 拥有广泛的浏览器支持,Floats经常被认为是过去的遗迹,一个来自过去时代的工具.

那么,我们为什么要谈论它? 原来有些事情 *only* 浮点能成就. 还有CSSWG? 也没有忘记,他们继续增强浮力。 它现在可以做一些疯狂的事情!

Floats允许文本"围着"嵌入式元素. 检查文本如何围绕此图像 :

```html
<style>
  img {
    float: left;
    margin-right: 16px;
  }
</style>

<p>
  Lorem Ipsum is simply dummy text of the printing and typesetting industry.
  Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
  scrambled it to make a type specimen book.
</p>
<img src="https://courses.joshwcomeau.com/cfj-mats/cat-300px.jpg" />
<p>
  It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
</p>
<p>
  Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.
</p>
```

漂浮的元素就像溪流中的巨石;其他内容围绕它平稳流动. 在这种情况下,文本会无缝地围绕一个图像, 但我们可以使用这个把戏用于 *any* 嵌入元素,不只是图像!

我们可以选择哪一边的元素应该通过路过 `left` 或 `right` 页:1 `float` 属性。 尝试切换上面的代码片段将图像浮到对面!

浮动项目不会带任何默认差值。 这意味着周围的文本会运行 *right up* 至浮积的元素, 往往感到幽闭恐惧。 通过添加 `margin-right` 我们用左飘移的元素 来创造一些缓冲

## 缩进

在网络上,通过间隔来区分段落是常规的;我们可以分辨段落的位置,因为段落之间有一大堆空间.

这不是区分段落的唯一方法 书籍一般使用 *indentation* 相反。

每个段落的第一行是内置的,这就是我们的眼睛如何可以区分一个段落和另一个段落. 他们之间没有额外的空间

我们怎样才能在网上完成? 有几种选择

我们可以在段落中选择第一个字母。 `:first-letter` 伪元素. 一点差值就能达到这个效果:

```html
<style>
  p::first-letter {
    margin-left: 2rem;
    font-size: 32px;
    initial-letter: 2; 
  }

  p {
    max-width: 500px;
    margin: 0 auto;
  }
</style>

<p>
  This is a paragraph that has been indented, using the
  <em>first-letter</em> pseudo-element. Normally, we can't
  apply CSS directly to text, but this pseudo-element acts
  as an invisible "span" that wraps around the first
  character.
</p>
<p>
  Indentation isn't super common on the web, but it's
  everywhere in print media! Most published books will use
  indentation like this, and will only add space between
  paragraphs at the end of a "section" or sub-chapter.
</p>
```

这种方法是有效的,但有一个更清晰的方法 我们可以做到这一点: `text-indent` CSS 属性 :

```html
<style>
  p::first-letter {
    margin-left: 2rem;
    font-size: 32px;
    initial-letter: 2; 
  }

  p {
    max-width: 500px;
    margin: 0 auto;
  }
</style>

<p>
  This is a paragraph that has been indented, using the
  <em>first-letter</em> pseudo-element. Normally, we can't
  apply CSS directly to text, but this pseudo-element acts
  as an invisible "span" that wraps around the first
  character.
</p>
<p>
  Indentation isn't super common on the web, but it's
  everywhere in print media! Most published books will use
  indentation like this, and will only add space between
  paragraphs at the end of a "section" or sub-chapter.
</p>
```

`text-indent` 不是新属性:在所有浏览器中都支持它,一直回IE 6!

`::first-letter` 对某些打字效果仍然有用,如"滴盖"(一个较大的第一个字母,一般在页面/章节的第一段).

## 合理对齐

在印刷中,文本通常被"说明理由"——这意味着每个单词之间的间隔被曲折,使每个行填充可用的水平空间:

```html
<style>
  p {
    text-indent: 2em;
    padding: 16px;
  }
</style>

<p>
  This paragraph has been justify-aligned. The goal with
  justify-aligned text is to create a sharp block of text
  that aligns both on the left and right edges. It
  accomplishes this goal by tweaking the spacing between
  each word. Historically, this process was painstakingly
  done by typographers, using their intuition and a hearty
  amount of hyphens to create well-formatted text.
</p>
```

尝试调整上方的窗格大小, 以查看文本在宽度增大和缩小时如何适应 !

> 关于理由的更多信息
>
> 阅读印刷设计师如何思考打字很有意义. 内 [The Elements of Typographic Style](https://www.goodreads.com/book/show/44735.The_Elements_of_Typographic_Style),作者罗伯特·布林赫斯特(Robert Bringhurst)解释道,文本在使用sans-serif或单空间字体时,或者当没有太多水平空间时,应该被"标记"(fancy exptography word for left-acond).
>
> 如果文本的列太窄,合理的对齐要么会产生尴尬的间隔,要么产生太多的连字符.

## 练习

### 构建一本书

利用本课描述的技术,将一些印刷风格应用到下面的游乐场.

您可以使用此图像作为参考 :

![Screenshot of a book-style layout, with 2 columns on separate bound pages](../../images/07_typography_and_media_04_04_screenshot_of_a_book_style_layout_with_2_columns_on_separate_bound_pages.png)

这个图像是作为一个实例提供的,而不是一个模型. 不要担心匹配到底。 您可以使用 HSL 来得出类似的颜色 。

使用的字体是 *Merriweather*自动应用。 我们稍后在本模块中将更多地了解网页字体.

**Note:** 中间的折叠是通过线性梯度完成的. 这不是这个课的主要重点,我们以后会更多地了解梯度,但欢迎你给它一个镜头!

```html
<main class="wrapper">
  <h2>Chapter 1</h2>
  <p>
    Outside the space-warp chamber, Rizal's great green sun had already set. Thick olive dusk eddied through the interplanetary transit center. I swore under my breath and slammed shut the warp-hatch switch.
  </p>
  <p>
    Locking bars whispered back. The hatch revolved on its axis, slow as an asteroid eroding. I threw another quick glance at my chrono. It still read the same as before: six Earth hours more… six hours to ferret out the truth or be forever reconditioned.
  </p>
  <p>
    —Six hours, that is, if Controller Alfred Kruze didn't cut it shorter.
  </p>
  <p>
    And if he did, Rizal might very well change status. Today, it was billed as the FedGov's outermost bastion against the Kel. Tomorrow, it could prove man's fatal flaw, the Achilles heel in our whole system of defenses.
  </p>
  <p>
    In which case—
  </p>
  <p>
    Involuntarily, I shivered.
  </p>
  <p>
    “Agent Traynor—?”
  </p>
  <p>
    The voice came from the shadows. A dull, phlegmatic, tranquilized, conditioned voice. I stopped short; turned fast. “Who's asking?”
  </p>
  <p>
    The man shrugged stolidly, not even picking up my tension. “I'm a port rep, Agent Traynor. Port rep second, that is—”
  <p>
    “So who told you to come out here? Who said you should meet me?”
  </p>
  <p>
    “Oh…” A pause. “Well, you see, there's this sigman, Agent Traynor. Up in the Interworld Communications section. He had a regular 7-D clearance report that a FedGov Security investigation agent was warping in—you have to file a 7-D on all warpings, you know, Agent Traynor, on account of restrictives. So—well, the rep first was out to eat, so I just notified Rizal Security, just a routine report, and the unit controller there, an Agent Gaylord, he said for me to meet you, and—”
  </p>
  <p>
    I bit down hard and shifted my weight, both at once, wondering if a broken jaw would interfere with the work of a port rep second.
  </p>
  <p>
    Only then, all at once, I caught the unmistakable whish of a grav-car sweeping in.
  </p>
  <p>
    The lights hit us almost in the same instant. Two seconds later a man who said he was Agent Gaylord was jumping down and locking wrists with me in Rizal's traditional greeting.
  </p>
  <p>
    Even that wrist-lock set my teeth on edge. It was too solid, too stolid, too thorough a job of conditioning.
  </p>
  <p>
    Or was it maybe, just a trifle over-done?
  </p>
</main>

<link rel="preconnect" href="https://fonts.gstatic.com">
<link href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&display=swap" rel="stylesheet">
```

这个节选取自友好杀手, 由S. M. Tenneshaw.

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```css
> .wrapper {
>   column-count: 2;
>   column-gap: 150px;
>   max-width: 64rem;
>   margin: 32px auto;
>   border: 2px solid hsl(35deg 10% 40%);
>   padding: 50px;
>   background: linear-gradient(
>     to right,
>     hsl(35deg, 30%, 90%),
>     hsl(35deg, 30%, 90%) 47%,
>     hsl(35deg, 30%, 70%) 49.5%,
>     hsl(35deg, 20%, 50%) 50%,
>     hsl(35deg, 30%, 70%) 50.5%,
>     hsl(35deg, 30%, 90%) 53%,
>     hsl(35deg, 30%, 90%)
>   );
> }
>
> h2 {
>   font-size: 2rem;
>   margin-bottom: 2em;
> }
>
> p {
>   text-align: justify;
> }
>
> p:first-of-type::first-letter {
>   font-size: 3em;
>   float: left;
>   line-height: 1em;
>   margin-right: 0.2em;
> }
>
> p:not(:first-of-type) {
>   text-indent: 2em;
> }
>
> * {
>   font-family: 'Merriweather', serif;
> }
> ```

> 首字母
>
> 在将来,做"滴盖"会像使用单曲一样简单 CSS 属性 :
>
> ```css
> p:first-of-type::first-letter {
>   initial-letter: 2; /* Number of lines to span */
> }
> ```
>
> 在编写本报告时,这些财产是: [not yet supported in Firefox](https://caniuse.com/css-initial-letter). 鉴于这是一种纯粹的化妆效果,根据具体情况,无论如何使用它可能还是好的。
