# 完全断层布局

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/15-full-bleed

一个共同的博客布局涉及一个单一的,以文字为中心的列:

![A blog layout with a single large column](../../images/08_css_grid_14_01_a_blog_layout_with_a_single_large_column.png)

在单元1中,我们了解到 [a max-width wrapper utility](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/10-widths#max-width-wrapper) 这可以帮助我们做到这一点。 我们甚至可以把它和 [the “ch” unit](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/06-text-styling) 从模块6中取自一个相当坚实的方法:

(单位:千美元) *real* 我们想用50-75ch, 但我选择了一个较小的值,

使用一个最宽的包装器是一种坚实的方法,但它确实把我们锁在了里面;每一个流入的儿童都将受到这个容器的制约。

但如果我们想让某些孩子"自由" 并填补整个窗口宽度呢?

![A blog layout with a single large column](../../images/08_css_grid_14_02_a_blog_layout_with_a_single_large_column.png)

拥有从边缘延伸到边缘的元素被称为"全血"元素,这个术语是从出版界借来的,当时杂志广告会被印刷到页的边缘.

一开始脸红,这似乎是一个不可能的问题。 如果我们的孩子是流入的, 它将受到它的束缚 块(在这种情况下, `.max-width-wrapper`). 如果我们把它从流中取出, 它会打破我们的布局 /引起重叠。

幸运的是, CSS Grid 这个问题的解决非常聪明。

以下是解决方案的MVP. 花点时间看看能不能弄明白

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns:
      1fr
      min(30ch, 100%)
      1fr;
  }
  .wrapper > * {
    grid-column: 2;
  }
  .full-bleed {
    grid-column: 1 / -1;
  }
  
  .meerkat {
    display: block;
    width: 100%;
    height: 300px;
    object-fit: cover;
  }
</style>

<main class="wrapper">
  <h1>Some Heading</h1>
  <p>
    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
  </p>
  <div class="full-bleed">
    <img
      alt="a satisfied-looking cute meerkat"
      src="https://courses.joshwcomeau.com/cfj-mats/meerkat.jpg"
      class="meerkat"
    />
  </div>
  <p>
    It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
  </p>
</main>
```

这里发生了很多事情,让我们把它打包!

## Grid 建筑业

我们创建了一个有3个明确柱子的网格.

- 我们的左纵队上阵了
  
  页:1
- 我们的中心栏目,我们的内容将走,
  
  分钟(30厘米,100%)
- 我们的右栏杆上
  
  页:1

[As we saw in an earlier lesson](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/06-text-styling),则 `ch` 单位等于 `0` 字符,在当前字体中。 让我们假设,在目前的情况下,我们 `0` 字符宽度为 15px。 这意味着我们 `30ch` 值翻译为 `450px`.

`450px` 宽度太大,无法适应许多移动显示。 这就是为什么我们有 `min()` 函数。 它夹住这个值,这样它就永远不会超过100%可用的空间. 在375px宽的电话上,我们的中心列将宽375px,而不是450px.

我们的两支纵队将分享所有剩余空间。 和汽车边距一样,这是确保中间柱被中心化的巧妙方法.

让我们想象一下我们的窗户是650px宽的. 我们的中心柱子消耗了450px的空间,所以还有200px的剩余部分. 因为两边的柱子都在消耗 `1fr`将中间的柱子推入屏幕中心

以下是一个可视化的画面,显示这是如何工作的:

页:1

30岁

页:1

## 列任务

当我们开始把孩子加入这个网格时, 他们会被分配到第一个可用的细胞。 这对我们是行不通的:我们希望我们的所有内容默认都分配给那个中间的列!

这就是这里 CSS 进来:

```css
.wrapper > * {
  grid-column: 2;
}
```

星号( A)`*`)是一个通配符:它与一切相符. 这意味着每个我们进入这个网格的小孩 会被排在第二列内

每个新孩子都会创建自己的隐含行,并占据中心栏:

<h1>

<p>

<p>

<p>

> 通关卡性能
>
> 您可能听说过使用通配符选择器( *) 是不良的做法 。 有些人会告诉你,它很慢,可以影响你页面的整体性能.
>
> 20年前,这是值得思考的。 今天,浏览器被优化到不需要那么担心选择器的性能;a [2011 article from Nicole Sullivan](https://calendar.perfplanet.com/2011/css-selector-performance-has-changed-for-the-better/) 讲述了浏览器为优化选择器外观所做的一些优化,从此才变得更为精密.
>
> 可能有些合成的基准 显示出不同选择器模式之间的明显差异 但在我自己的作品中 我从未注意到任何使用通配符选择器的问题

## 成年儿童

最后,我们需要一个方法,"选择"到全血行为!

这家伙就是从那里进来的:

```css
.full-bleed {
  grid-column: 1 / -1;
}
```

任何适用 `.full-bleed` 类从第一列到最后一列。

情况如下:

<h1>

<p>

<img class="full-bleed">

<p>

这会导致一些 *very* 高高的图像,在非常宽的屏幕上, 所以我喜欢把它与固定的高度, `object-fit`:

```css
.meerkat {
  display: block;
  width: 100%;
  height: 300px;
  object-fit: cover;
}
```

详情请查阅 `object-fit`,检查一下课程 [Fit and Position](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/14-img-fit).

> 负数?
>
> 我们 `.full-bleed` 分类 `1 / -1`为什么我们把正负数字混为一谈?
>
> 每个网格线都有正数(从左边算)和负数(从右边算). 我们在片段里说 我们希望我们的元素从左边的第一列开始, 从右边的第一列结束, 跨越整个网格。
>
> 功能上相当于这个:
>
> ```css
> .full-bleed {
>   grid-column: 1 / 4;
> }
> ```
>
> 使用的好处 `1 / -1` 是它防止了我们的未来密码。 如果我们决定在这个网格上再加一列 `1 / 4` 需要更新到 `1 / 5`不过 `1 / -1` 将永远伸展 *whole* 网格,无论它有多少列。

## 添加沟槽

你可能已经注意到,当窗口较小, 感觉非常拥挤:

![Screenshot from a smaller window with no padding](../../images/08_css_grid_14_03_screenshot_from_a_smaller_window_with_no_padding.png)

我们没有在这个网格上添加任何漏洞或粘贴,所以内容会一直跑到边缘是有意义的.

如果我们在电网上加电源, 它会给我们一些喘息空间, 但是它也阻止了全血元素 真正的全血:

```css
.wrapper {
  display: grid;
  grid-template-columns:
    1fr
    min(30ch, 100%)
    1fr;
  padding-left: 16px;
  padding-right: 16px;
}
```

![Screenshot from a smaller window with padding](../../images/08_css_grid_14_04_screenshot_from_a_smaller_window_with_padding.png)

注意我们的照片 已经不全血了 这其实是个棘手的问题:我们如何给标准孩子一点呼吸空间而不影响 `.full-bleed` 那些吗?

我们可以吃我们的蛋糕 也可以用它 *negative margin* 给满血儿的:

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns:
      1fr
      min(30ch, 100%)
      1fr;
    padding-left: 16px;
    padding-right: 16px;
  }
  .wrapper > * {
    grid-column: 2;
  }
  .full-bleed {
    grid-column: 1 / -1;
    margin-left: -16px;
    margin-right: -16px;
  }
</style>

<main class="wrapper">
  <h1>Some Heading</h1>
  <p>
    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
  </p>
  <div class="full-bleed">
    <img
      alt="a satisfied-looking cute meerkat"
      src="https://courses.joshwcomeau.com/cfj-mats/meerkat.jpg"
      class="meerkat"
    />
  </div>
  <p>
    It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
  </p>
</main>
```

我们的容器有16px的贴板, 但我们的全血儿们会消除这一点, 用我们看到的负差计 [way back in Module 1](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/07-margin#stretched-content)!

这个方法的唯一问题就是有一个 *implicit dependency* 在父母的垫子和孩子的边际之间 稍后,我们可能希望调整父母的垫子,忘记更新边距,打破布局.

我们可以用 CSS 变量 :

```css
.wrapper {
  --breathing-room: 16px;

  display: grid;
  grid-template-columns:
    1fr
    min(30ch, 100%)
    1fr;
  padding-left: var(--breathing-room);
  padding-right: var(--breathing-room);
}
.wrapper > * {
  grid-column: 2;
}
.full-bleed {
  grid-column: 1 / -1;
  margin-left: calc(
    var(--breathing-room) * -1
  );
  margin-right: calc(
    var(--breathing-room) * -1
  );
}
```

有了这个变量,如果不同时更新差值,就不可能调整垫面.

> 与微积分相迷
>
> 上述方法由Discord用户The Kayser提出. 我修改了这个课 因为我更喜欢他们的方法 而不是我原来的
>
> 如果你好奇的话,我最初是这样解决的:
>

>
> 是这样的:
>
> - 我加入16px 纵列之间的水平差距。 这在中心柱子周围形成了沟槽
> - 为了防止卷轴汉堡弹出,我把中心柱的宽度缩小了32px,即沟槽的总大小
>
> 这两种办法都行之有效,但后一种办法似乎太“聪明”。 而对于现实世界的生产代码来说,“聪明”很少是一件好事。
