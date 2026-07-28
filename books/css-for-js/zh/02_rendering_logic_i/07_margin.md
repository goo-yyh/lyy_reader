# Margin

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/07-margin

最后，是三件套中的第三个：*margin*。Margin 会增加元素 *周围* 的空间，给它一点呼吸空间。就像前面看到的，margin 是“私人空间”。

从某些方面看，margin 是最不定形、最神秘的。它能做一些很奇怪的事情，比如把元素拉出父元素，或者让元素在容器中居中。

让我们看看能不能把这个狡猾的属性讲清楚！

## 语法

margin 的语法看起来和 padding 非常像：

```css
.spaced-box {
  margin: 20px;
}

.asymmetrically-spaced-box {
  margin: 20px 10px;
}

.individually-specified-box {
  margin-top: 10px;
  margin-left: 20px;
  margin-right: 30px;
  margin-bottom: 40px;
}
.logical-box {
  margin-block-start: 20px;
  margin-block-end: 40px;
  margin-inline-start: 60px;
  margin-inline-end: 80px;
}
```

几节课前我们已经学过 [简写属性](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/05-padding)，这里就不重复了。如果需要复习，可以回去看一下！

## 负 margin

对于 padding 和 border，只支持正数（包括 0）。但对于 margin，我们可以进入负数范围。

负 margin 可以把一个元素拉出父元素：

```html
<style>
  .pink.box {
    margin-top: -32px;
    margin-left: -32px;
  }
</style>

<main>
  <div class="pink box"></div>
</main>
```

负 margin 也可以把元素的兄弟元素拉近：

```html
<style>
  .pink.box {
    margin-bottom: -32px;
  }
  .neighbor {
    margin-left: 16px;
  }
</style>

<main>
  <div class="pink box"></div>
  <div class="neighbor"></div>
</main>
```

很有意思，对吧？上面的 `.pink.box` 有一个负的 *底部* margin，结果是它的兄弟元素被 *向上拉*，并和粉色盒子重叠。

我们很容易陷入一个误区：以为 margin 只是在改变被选中元素的位置。但实际上，它是在改变 *元素之间的间隙*。负 margin 会缩小某个元素下方的间隙，让后面的元素向上靠近。

最后，负 margin 还可以影响 *所有后续兄弟元素* 的位置。看看当我们给一系列盒子中的 *第一个盒子* 应用负 margin 时会发生什么：

```html
<style>
  .lifted.box {
    border-color: deeppink;
    margin-top: -24px;
  }
</style>

<main>
  <div class="lifted box"></div>
  <div class="box"></div>
  <div class="box"></div>
</main>
```

有意思的是那两个黑色盒子：**它们会“跟着”深粉色盒子一起上移。**

当我们用 margin 微调一个元素的位置时，也可能同时微调了后续每个元素的位置。这和其他移动元素的方法不同，比如使用 `transform: translate`（后面会讲到）。

如果你想深入了解负 margin 的细节，可以阅读 Peter-Paul Koch 写的这篇 [深入文章](http://www.quirksmode.org/blog/archives/2020/02/negative_margin.html)。

## Auto margins

Margins 还有另一个技巧：它们可以用来让容器里的子元素居中。

观察一下，当我们把一个元素的左右 margin 设置为 `auto` 时会发生什么：

```html
<style>
  .content {
    width: 50%;
    margin-left: auto;
    margin-right: auto;
  }
</style>

<main>
  <section class="content">
    Hello World
  </section>
</main>
```

如果在 devtools 中检查这个元素，会看到浏览器在元素两侧应用了等量的 margin：

![A screenshot of the above playground, with yellow boxes showing margin](../../images/02_rendering_logic_i_07_01_a_screenshot_of_the_above_playground_with_yellow_boxes_showing_margin.png)

![A screenshot of the browser's box-model inspector, showing 85px of margin on either side](../../images/02_rendering_logic_i_07_02_a_screenshot_of_the_browser_s_box_model_inspector_showing_85px_of_margin_on_either_side.png)

`auto` 值会尝试填满 *最大可用空间*。它在 `width` 属性上的工作方式也类似，我们很快就会看到。

当我们同时把 `margin-left` 和 `margin-right` 设置为 `auto` 时，就是在告诉它们各自占用尽可能多的空间。就像 Hungry Hungry Hippos 游戏一样，两边都会试图吞掉元素周围所有可用空间。不过它们势均力敌，所以谁也赢不了；最终总是打成平手。

如果你把元素周围的可用空间平均分配到两侧，就会让这个元素居中。这是这个机制带来的一个愉快副产物！

有两个注意点：

- 这只适用于水平 margin。
  
  把顶部/底部 margin 设置为
  
  auto
  
  等价于把它设置为
  
  0px
  
  *
  
  。
- 这只适用于有显式宽度的元素
  
  。块元素天然会增长以填满可用水平空间，所以我们需要给元素一个
  
  width
  
  才能让它居中。

> 过时了吗？
>
> 你可能会想：既然我们已经有了 Flexbox 和 Grid 这样的现代布局渲染模式，这种居中技巧是不是已经过时了？
>
> 答案是“没有”，但这里有一点细微差别。
>

>
> Flexbox 和 Grid 都是管理布局的强大工具，我们很快会系统学习它们。这些属性应用在容器上，会影响所有子元素。
>
> auto-margin 技巧的好处在于，它可以选择性地应用到容器中的某一个子元素上。
>
> 例如，假设我们正在构建一个博客。文章里有很多标题、段落和图片，我们希望它们正常排版。但我们希望引用块居中。
>
> 我们可以把 Flexbox 或 Grid 应用到父元素上，但那样会影响容器里的 *所有* 其他内容。我们可以用 Grid 搞一些 [巧妙方法](https://courses.joshwcomeau.com/css-for-js/07-css-grid/15-full-bleed) 绕过去，但会折腾很多。
>
> auto-margin 技巧可以直接贴到任何现有布局里，而且效果很好。
>
> 归根结底，它们是不同工具，适用于不同场景。把它们都学会之后，你就不会拿锤子拧螺丝，或者拿螺丝刀钉钉子。
