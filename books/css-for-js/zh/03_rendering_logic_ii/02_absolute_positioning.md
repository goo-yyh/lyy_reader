# 绝对定位

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/02-absolute

到目前为止，我们看到的所有元素都是有序布局的，一个接一个地排列。我们通常把这称为“in flow”，这是对 Flow layout 的引用（不过现在它也可以指 Flexbox 等其他布局模式）。

但如果我们想打破规则呢？如果我们想把一个元素从这种有序流里拿出来，然后贴到任何想要的位置呢？

在这些场景中，*绝对定位*就是我们的朋友。

我们通常会把绝对定位用于这类东西：

- 需要浮在 UI 上方的 UI 元素，比如 tooltip 或 dropdown。
- 需要固定在某些位置的装饰元素（例如抽象插图）。
- 把多个元素叠放在同一个位置，比如一副纸牌。

先来看一个例子：

```html
<style>
  .pink.box {
    position: absolute;
    top: 0px;
    right: 0px;
    width: 75px;
    height: 75px;
    background: deeppink;
  }
</style>

<div class="pink box"></div>
<p>Hello World</p>
```

在 Flow layout 中，我们会预期粉色盒子位于段落上方，因为这是它们在 DOM 中的顺序。不过由于粉色盒子使用了绝对定位，有两件事不同了：

1. 粉色盒子贴在预览框的右上角。
2. “Hello world” 段落向上移动，填补了粉色盒子通常会占据的空间。

我们逐个来看。

## 基于框架放置

说到绝对定位时，这是人们最先想到的东西。我们可以把某个东西贴到角落里，或者根据约束它的盒子来定位某个东西，而忽略它的“自然”位置。

我们可以用 4 个属性做到这一点：`top`、`left`、`right` 和 `bottom`。上面我们通过指定盒子距离顶部边缘 0px、距离右侧边缘 0px，把它贴到了右上角。

它也不一定非要贴着边缘。比如：

```html
<style>
  .pink.box {
    position: absolute;
    top: 20px;
    left: 25%;
    width: 75px;
    height: 75px;
    background: deeppink;
  }
</style>

<div class="pink box"></div>
```

我们指示盒子位于框架顶部边缘下方 20px，并距离左侧边缘 25%。百分比基于可用空间总量。

![](../../images/03_rendering_logic_ii_02_01_width_percentage.png)

注意，这和相对定位是完全不同的机制。绝对定位元素是基于其容器调整的，而不是基于其 in-flow 位置调整的。

为了让这一点更清楚，可以试着把粉色盒子移动到 HTML 中段落的上方，让它成为 `<style>` 标签后的第一个元素。注意，渲染输出不会发生任何变化！

```html
<style>
  .pink.box {
    position: absolute;
    top: 0px;
    right: 0px;
  }
</style>

<p>Paragraph One</p>
<p>Paragraph Two</p>
<p>Paragraph Three</p>
<!--
  cut-and-paste this box so
  that it sits above the
  paragraphs
-->
<div class="pink box"></div>
```

### 默认放置

这里有个问题：如果你设置了 `position: absolute`，但*没有*通过 `top` / `left` / `right` / `bottom` 给它锚点，会发生什么？

下面是一个 playground。看看你能否弄明白它在做什么：

```html
<style>
  .box {
    background: slateblue;
  }
</style>

<p>
  Lorem Ipsum is simply dummy text of
  the printing and typesetting industry.
  <span class="box">Hello World</span>
  It has survived not only five centuries,
  but also the leap into electronic
  typesetting, remaining essentially
  unchanged.
</p>
```

提示：试着调整“Result”面板的尺寸！

如果我们不给 absolute 元素锚点，**它会停留在默认的 in-flow 位置**。我会把它理解为从 Flow layout “继承”了默认位置。

你可以通过移除 `position: absolute` 自己验证。注意这个元素基本上仍然位于同一个位置！*

不过它还有另一个效果。它会导致 absolute 元素叠在周围文本之上。这就引出了绝对定位的第二个方面……

## 对布局的影响

这一点没那么明显，但可能更重要。当我们把某个东西设置为 `position: absolute` 时，实际上是在**把它从 flow 中拉出来。**

浏览器进行元素布局时，实际上会假装绝对定位元素不存在。它们是“无实体的”：你可以把手直接穿过去，就像全息影像或幽灵一样。

为了把这一点讲透，下面有 3 个被设置为绝对定位的段落：

```html
<style>
  p {
    position: absolute;
  }
</style>

<p>This is a paragraph.</p>
<p>Another paragraph, with different words.</p>
<p>Finally, to complete the set, a third.</p>
```

浏览器会先把第一个段落放在自然位置，也就是文档顶部，但因为它是 absolute，浏览器仍然认为那片空间是空的。

接着，第二个段落会被添加到它的自然位置，也就是同样位于顶部，因为容器实际上是“空的”。

每个提供的 `absolute` 元素都会继续经历这个过程。

能够把元素从 flow 中取出非常方便。任何时候，只要你希望某个元素“浮在”内容上方，比如 tooltip、dropdown 或 modal，绝对定位都是你的朋友。

### 折叠的父元素

把元素从 flow 中取出的能力通常很有用，但有时也会让人烦。考虑这个例子：

```html
<style>
  .child {
    /* Toggle this property: */
    /* position: absolute; */

    width: 200px;
    height: 200px;
    background: hotpink;
    opacity: 0.5;
  }

  .parent {
    border: 4px solid;
  }</style>

<div class="parent">
  <div class="child"></div>
</div>
```

在这个例子中，我们有一个粉色盒子位于黑色边框的父元素中。当我们开启 `position: absolute` 时，你会注意到父元素会向下“折叠”，变成 8px 高（4px 顶部边框，4px 底部边框）。

为什么会这样？从 flow layout 的角度看，父元素是空的！记住，absolute 元素像全息影像一样，它们并不*真正*存在。由于这个父元素没有其他子元素，它就像一个空的 div。

> 适合任务的工具
>
> 你可能会想：*我们该怎么修复它？* 有没有办法在子元素继续使用绝对定位的同时，阻止父元素折叠？
>
> 很遗憾，我不知道有什么方式能做到这一点（至少不借助一堆 hacky JS 不行），但我有点觉得这问错了问题。
>
> *一般来说*，绝对定位是为那些我们*不希望*它影响周围布局的情况准备的。
>
> 如果你一遍又一遍遇到这个问题，很可能说明你在一些更适合其他布局模式（例如 Flexbox、Grid）的场景中使用了绝对定位。

## 绝对尺寸

> 视频已跳过。

下面是视频中的 playground：

```html
<style>
  .abs {
    position: absolute;
    top: 32px;
    left: 32px;
    border: 2px solid slateblue;
  }
</style>

<div class="abs">
  Look at me! I am a very long sentence with far too many words and letters to fit on a single line in the available space.
</div>
```

