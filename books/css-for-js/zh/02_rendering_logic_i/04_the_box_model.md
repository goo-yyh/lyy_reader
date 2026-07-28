# 盒模型

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/04-the-box-model

最常见的 CSS 面试题大概就是这个：

> 你能解释一下盒模型吗？

它就像 CSS 版本的“什么是闭包？”或者“经典继承和原型继承有什么区别？”。

因为这个问题太常见了，你可能在准备面试时读过相关内容，或者在训练营里学过。通常来说，给出的答案会比较浅，只是快速略过很多细节。这有点可惜，因为盒模型是 CSS 渲染模型中非常关键的一部分！

接下来的几节课里，我们会更深入一点，学习浏览器如何使用盒模型来决定布局。

## 冬季层次

组成盒模型的四个方面是：

1. Content
2. Padding
3. Border
4. Margin

一个有帮助的类比，是想象一个人冬天出门散步，穿着一件厚厚的蓬松外套：

![illustration of a man in a winter coat, with scarf and hat](../../images/02_rendering_logic_i_04_01_illustration_of_a_man_in_a_winter_coat_with_scarf_and_hat.png)

- 
  content
  
  是这个人本身，也就是外套里面的人。
- 
  padding
  
  是外套里的聚酯填充物。填充物越多，外套就越蓬松，这个人占用的空间也越大。
- 
  border
  
  是外套的面料。它有厚度和颜色，也会影响这个人的外观。
- 
  margin
  
  是这个人的“私人空间”。正如我们近年来学到的，周围保留 2 米（6 英尺）的空间是件好事。

我们会继续学习这些属性；除了概念模型以外，要有效使用它们，其实还有不少出人意料的细微差别！

## 在浏览器中调试

> Video skipped.

## Box Sizing

当我们说一个元素的 `width` 应该是 `100%` 时，它实际意味着什么？

事实证明，浏览器的理解可能和你略有不同。我们来探索一下。

这些方面会影响元素尺寸。

下面这段代码会在屏幕上画出一个黑色矩形（来自 border）。这个矩形的尺寸是多少？

```html
<style>
  section {
    width: 500px;
  }
  .box {
    width: 100%;
    padding: 20px;
    border: 4px solid;
  }
</style>

<section>
  <div class="box"></div>
</section>
```

> Exercise content skipped.

![screenshot of the thing element, showing the box model calculations](../../images/02_rendering_logic_i_04_02_screenshot_of_the_thing_element_showing_the_box_model_calculations.png)

当我们把 `.box` 设置为 `width: 100%` 时，我们是在说这个盒子的 *内容尺寸* 应该等于可用空间，也就是 `500px`。padding 和 border 会在这个基础上 *额外加上去*。

最终盒子的宽度会是 548px，因为左右两侧各加了 20px 的 padding 和 4px 的 border：`500 + 20 * 2 + 4 * 2`。

高度也会发生同样的事情：因为元素是空的，它的内容尺寸是 0px，然后同样的 border 和 padding 会叠加在上面。

这种行为很令人意外，通常也不是我们作为开发者想要的！好在浏览器提供了一个逃生出口。

`box-sizing` 这个 CSS 属性允许我们改变尺寸计算规则。默认值（`content-box`）只考虑内部内容，但它还提供了另一个值：`border-box`。

使用 `box-sizing: border-box` 时，行为会 **直观得多**。

> Video skipped.

你可以在这里玩一玩视频里的代码片段：

```html
<section>
  <p>Hello World</p>
</section>
```

### 新默认值

与其记得在每个布局元素上切换 box-sizing，我们可以用下面这段方便的 CSS 代码，把它设置成 *所有* 元素的默认值：

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

这是我 [自定义 CSS reset](https://www.joshwcomeau.com/css/custom-css-reset/) 里的第一条规则，而且可以说是最重要的一条。有了这个 box-sizing 模型，一切都会直观很多！

> 为什么要包含伪元素？
>
> 你可能会疑惑：为什么需要添加 `*::before` 和 `*::after`？通配选择器（`*`）不应该选中 *所有东西* 吗？
>
> 嗯，是也不是。`*` 选择器会选中所有 *元素*，但 `::before` 和 `::after` 不被视为元素。它们是 *伪*元素。因此我们需要显式选中它们。
