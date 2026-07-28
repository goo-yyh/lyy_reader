# 相对定位

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/01-positioning

![Rendering Logic II cover](../../images/03_rendering_logic_ii_01_cover.png)

在上一个模块中，我们学习了 Flow layout。它是 Web 上“元老级”的布局算法。但它并不是唯一的布局算法。

在这一节中，我们会看看另一种布局模式：*Positioned layout*。

Positioned layout 的定义性特征是：项目可以重叠。Flow Layout 算法会非常努力地确保多个元素永远不会占据同一批像素。不过，在 positioned layout 中，我们可以打破这个限制。

我们可以通过 `position` 属性启用 Positioned layout。它可以设置为 `relative`、`absolute`、`fixed` 或 `sticky`。每一种的工作方式都很独特，就像布局算法内部的一个小型布局算法。

在接下来的课程中，我们会探索 Positioned layout 的这些不同变体。

> Static positioning
>
> `position` 属性的默认值是 `static`。
>
> 偶尔，你会看到一些教程提到“statically-positioned”元素。这真正的含义只是：这些元素*没有*使用 Positioned layout；它们使用的是其他布局模式，比如 Flow、Flexbox 或 Grid。
>
> 如果某个元素当前正在使用 Positioned layout，而你想退出它，可以把 `position` 设置为 `static` 或 `initial`：
>
> ```css
> .box {
>   /* Revert to its default value, which is ‘static’ */
>   position: initial;
> }
> ```

## 相对定位

在所有 Positioned layout 的子类型中，`relative` 是最微妙的。

```css
.some-box {
  position: relative;
}
```

你经常可以把 `position: relative` 拍到一个元素上，然后观察到完全没有差异。它看起来没有任何效果！

事实上，它会做两件事：

1. 约束某些子元素（我们很快会讲到！）
2. 允许使用额外的 CSS 属性。

当我们启用 Positioned layout 时，会启用一小组新的 CSS 属性，包括：

- top
- left
- right
- bottom

我们可以使用这些方向值来移动元素。对于相对定位来说，这些值是*相对于元素自然位置*的。

常见做法是使用 `top` 和 `left`，分别沿垂直轴和水平轴推动元素。可以在这里试一下，看看元素如何响应：

```html
<style>
  .box {
    position: relative;
    /* 👇 Change me! */
    top: 0px;
    left: 0px;
  }
</style>

<div class="wrapper">
  <div class="box"></div>
</div>
```

你也可以使用负数把元素推向相反方向；对于相对定位的节点来说，`left: -10px` 的效果和 `right: 10px` 一样。

你可能会想：“这很酷，但我已经可以用 margin 来移动元素了！区别是什么？”

**最大的区别是 `position` 不会影响布局。** 当我们给元素应用 margin 时，它可能会影响许多其他元素，甚至导致它们一起移动。但当我们用 top/left/right/bottom 推动一个相对定位元素时，这种位移发生在所有布局计算*之后*。因此，其他东西不会移动。

在这个 playground 中比较它们：

```html
<style>
  .with-margin {
    margin-top: 20px;
  }
  .with-position {
    position: relative;
    top: 20px;
  }
</style>

<section>
  Natural
  <div class="pink box"></div>
  <div class="box"></div>
  <div class="box"></div>
</section>
<section>
  “margin-top”
  <div class="pink box with-margin"></div>
  <div class="box"></div>
  <div class="box"></div>
</section>
<section>
  “top”
  <div class="pink box with-position"></div>
  <div class="box"></div>
  <div class="box"></div>
</section>
```

无论我们使用相对定位和 `top`，还是使用 `margin-top`，粉色盒子最终都会出现在同一个位置（比自然位置低 20px）。不过使用 `margin-top` 时，粉色盒子下面的黑色盒子也会一起被挤下去，就像一排汽车被迫倒车给卡车转弯让路。

类似地，当块级项目没有指定宽度时，如果 `margin-left` 增大，它们可能会动态缩小。另一方面，`left` 会在不改变项目尺寸的情况下移动项目。

```html
<style>
  .with-margin {
    margin-left: 40px;
  }
  .with-position {
    position: relative;
    left: 40px;
  }
</style>

<section>
  “margin-left”
  <div class="pink box with-margin"></div>
</section>
<section>
  “left”
  <div class="pink box with-position"></div>
</section>
```

注意右侧列的盒子如何“渗出”容器，而左侧列的盒子会变窄。

哪一种更好？这取决于具体情况！有时你希望独立移动某个项目，有时你希望它保持“感知上下文”。还有第三种选择，也就是使用 transform，我们会在[课程后面](https://courses.joshwcomeau.com/css-for-js/08-animations/01-transforms)学到。

最后，需要注意的是，相对定位可以应用于*块级元素和行内元素*。这让我们能够微调行内元素的位置，而用其他方式很难做到。

```html
<style>
  strong {
    position: relative;
    top: -4px;
  }
</style>

<p>
  This paragraph has some bolded text, and it <strong>appears to float</strong> a bit!
</p>
```

相对定位打开了一些有趣的门，不过我们才刚开始接触这种布局模式。接下来看看另一个变体。

