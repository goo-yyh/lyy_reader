# 边框半径

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02-radius

正如我们所看到的, `border-radius` 财产让我们绕着盒子的角落:

喜欢这么多在 CSS,此属性 *appears* 很简单 但我们只看到冰山的一角 我们可以做一些很酷的事情 `border-radius`!

## 百分比

你有没有尝试过在非平方元素上使用一定比例的边线辐射?

结果有点古怪:

为了了解这里发生的事情,我们需要更深入地研究一下这个地产是如何运作的.

那个 `border-radius` 属性实际上是 4 个不同的缩写 CSS 属性 :

- 边框-左上-射线
- 右上边光圈
- 边框- 右下- 弧度
- 边框- 左下- 弧度

每一个属性都接受 *two values*:水平半径,和垂直半径.

检查一下 如果我通过两个不同的值 左上角:

```html
<style>
  .card {
    width: 300px;
    height: 150px;
    background: white;
    border-top-left-radius: 40px 20px;
  }
</style>

<article class="card"></article>
```

第一个值用作椭圆的横向半径. 第二个值作为垂直半径:

![The above playground, with a visual ellipse to show the corner](../../images/10_little_big_details_06_01_the_above_playground_with_a_visual_ellipse_to_show_the_corner.svg)

就是这样 `border-radius` 工作在下层。 当我们传递一个值像 `32px`,该单值使用8次:

![The above playground, with a visual ellipse to show the corner](../../images/10_little_big_details_06_02_the_above_playground_with_a_visual_ellipse_to_show_the_corner.svg)

这里变得奇怪:当我们使用一个百分比时,水平半径将基于宽度,垂直半径将基于高度.

比如说,这里的拐角是... `border-radius: 25%`:

![The above playground, with a visual ellipse to show the corner](../../images/10_little_big_details_06_03_the_above_playground_with_a_visual_ellipse_to_show_the_corner.svg)

以下是如何思考: 椭圆会与元素本身成正比. 如果我们的元素的宽度为300px,高度为150px,则其宽度比为2:1. 当我们使用单一百分比值时 `border-radius`,它产生一个椭圆形,其尺寸比例相同。

如果我们设定 `border-radius` 改为: `50%`发生了一些特别的事

如果半径为50%,则表示直径为100%. 因此,我们有一个椭圆, 它的宽度和高度与元素本身相同。 因此,我们的形状变成了椭圆形:

![The above playground, with a visual ellipse to show the corner](../../images/10_little_big_details_06_04_the_above_playground_with_a_visual_ellipse_to_show_the_corner.svg)

## 全速语法

所以我们看到了 `border-radius` 实际需要8个单独的值:有4个角,每个角可以指定一个水平 *and* 垂直半径。

我们可以把8个值都传给 `border-radius` 与我们的朋友, `/` 分隔符 :

```css
.box {
  border-radius: 10% 20% 30% 40% / 50% 60% 70% 80%;
}
```

前4个数字都是 *horizontal radiuses*。从左上角开始,我们按顺时针顺序指定它们。

最后四个数字是 *vertical radiuses*,也从左上方按顺时针顺序指定。

如果只提供前4个号码,它们会被复制到最后4:

```css
.box {
  /* These two declarations are equivalent: */
  border-radius: 10% 20% 30% 40%;
  border-radius: 10% 20% 30% 40% / 10% 20% 30% 40%;
}
```

如果只提供一个值,它被复制到所有8个值:

```css
.box {
  /* These two declarations are equivalent: */
  border-radius: 100px;
  border-radius: 100px 100px 100px 100px / 100px 100px 100px 100px;
}
```

## 布局形状

通过使用所有8个边框射线值,我们可以创造出一些可爱的blobby形状!

检查出来 [this neat tool by 9Elements](https://9elements.github.io/fancy-border-radius):

通过沿周边拖动手柄,我们可以定制我们元素的特定形状. 一旦我们得到一个我们满意的价值, 我们可以复制/复制 CSS 进入我们的申请!

[Visit “Fancy Border Radius”](https://9elements.github.io/fancy-border-radius)

(不幸的是,这个工具不支持键盘交互,需要使用指针设备. )
