# Stacking Contexts

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/07-stacking-contexts

这里有一个答案出乎意料复杂的问题：当元素重叠时，浏览器如何决定哪个元素渲染在“上面”？

这取决于布局模式！

在 Flow layout 中，元素很少重叠，但我们可以用负 margin 强行制造重叠：

```html
<style>
  .box {
    width: 50px;
    height: 50px;
    border: 3px solid;
    background: silver;
    font-size: 2rem;
    text-align: center;
  }
  
  .second.box {
    margin-top: -30px;
    margin-left: 20px;
    background: hotpink;
  }
</style>

<div class="first box">
  Aa
</div>
<div class="second box">
  B
</div>
```

在这个例子中，DOM 顺序很重要。粉色盒子在 DOM 中位于银色盒子之后，因此会被绘制在上方。

不过这里有一个细节：在 Flow layout 中，内容和背景是分开绘制的。

看看如果我们给这些盒子添加一些文本，会发生什么：

```html
<style>
  .box {
    width: 50px;
    height: 50px;
    border: 3px solid;
    background: silver;
    font-size: 2rem;
    text-align: center;
  }
  
  .second.box {
    margin-top: -30px;
    margin-left: 20px;
    background: hotpink;
  }
</style>

<div class="first box">
  Aa
</div>
<div class="second box">
  B
</div>
```

在 Flow layout 中，背景色和边框真正意义上就是*背景*。内容会浮在上方。这就是为什么字母 `A` 会显示在粉色盒子上方。

事实是，Flow layout 并不是围绕分层来设计的。大多数时候，当我们想要让元素分层时，会希望使用 positioned layout。

看看如果给银色盒子添加相对定位，会发生什么：

```html
<style>
  .first.box {
    position: relative;
  }
</style>

<div class="first box">
  A
</div>
<div class="second box">
  B
</div>
```

一般来说，**positioned 元素总是会渲染在 non-positioned 元素之上**。我们可以把它想成一个两阶段过程：首先，所有 non-positioned 元素会被渲染（所有使用 Flow、Flexbox、Grid 的元素……）。接着，所有 positioned 元素会被渲染在上方（relative、absolute、fixed、sticky）。

如果我们把*两个*元素都设置为相对定位呢？这种情况下，DOM 顺序会获胜：

```html
<style>
  .box {
    position: relative;
  }
</style>

<div class="first box">
  A
</div>
<div class="second box">
  B
</div>
```

总结一下：

- 当所有兄弟元素都在 Flow layout 中渲染时，DOM 顺序控制背景元素如何重叠，但内容总会浮到最前面。
- 如果某个兄弟元素使用 positioned layout，无论 DOM 顺序如何，它都会出现在 non-positioned 兄弟元素上方。
- 如果两个兄弟元素都使用 positioned layout，DOM 顺序控制哪个元素在上方。和 Flow layout 不同，内容不会浮到最前面。

这就是默认情况下 stacking order 的计算方式，但 CSS 给了我们一个工具来覆盖默认行为。下面来聊聊 `z-index` 属性。

## z-index

如果我们希望分层顺序不同于 DOM 顺序，可以使用 `z-index` 属性手动重新排序：

```html
<style>
  .box {
    position: relative;
  }
  
  .first.box {
    z-index: 2;
  }
  
  .second.box {
    z-index: 1;
  }
</style>

<div class="first box">
  A
</div>
<div class="second box">
  B
</div>
```

`z-index` 只对 positioned 元素生效*。如果元素在 Flow layout 中渲染，它不会产生任何效果。

`z-index` 中的 `z` 指的是 `z` 轴：

- x
  
  是左/右
- y
  
  是上/下
- z
  
  是前/后

一个很好的理解方式是：z-index 更高的元素在 3D 空间中被放得离观察者*更近*，仿佛从屏幕里伸出来：

312

（把鼠标悬停在 iMac 上查看可视化！）

`z-index` 属性的默认值是 `auto`，它等价于数字 `0`。因此，任何大于 0 的值都可以用来“提升”元素，让它位于兄弟元素前方：

```html
<style>
  .box {
    position: relative;
  }
  
  .first.box {
    z-index: 1;
  }
  
  .second.box {
    /* Not setting a z-index value */
  }
</style>

<div class="first box">
  A
</div>
<div class="second box">
  B
</div>
```

### 负 z-index

z-index 值必须是整数，并且允许为负数。`z-index: -1` 是一个有效声明。

不过以我的经验，负 z-index 会引入额外复杂度，却没有提供太多收益。每次我尝试使用负 z-index 值，最后都会后悔。

因此，本课程不会讲它们。

## 介绍 stacking context

> 视频已跳过。

这个视频中展示的 playground 可以在这里尝试：

```html
<style>
  header {
    position: relative;
    z-index: 2;
  }

  main {
    position: relative;
    /*
      Toggle this property to
      create/destroy the stacking
      context
    */
    z-index: 1;
  }

  .tooltip {
    position: absolute;
    z-index: 999999;
    top: -12px;
  }

  /* Additional styles: */
  body {
    background: #eee;
  }

  header {
    height: 60px;
    line-height: 60px;
    background: pink;
    text-align: center;
  }

  main {
    padding: 32px;
  }

  .tooltip {
    left: 0px;
    right: 0px;
    margin: 0 auto;
    width: 90px;
    text-align: center;
    padding: 8px;
    background: white;
    box-shadow: 1px 2px 8px hsl(0deg 0% 0% / 0.25);
    border-radius: 6px;
  }
</style>

<header>
  My Cool Site
</header>

<main>
  <div class="tooltip">
    A tooltip
  </div>
  <p>Some main content</p>
</main>
```

### 创建新 context

在上面的视频中，我们看到可以通过组合非 static 的 position 和 `z-index` 来创建 stacking context。不过这不是唯一方式！

下面是其他一些会创建新 stacking context 的声明：

- 将
  
  opacity
  
  设置为小于
  
  1
  
  的值
- 将
  
  position
  
  设置为
  
  fixed
  
  或
  
  sticky
  
  （这些值不需要 z-index！）
- 应用一个不是
  
  normal
  
  的
  
  mix-blend-mode
- 给
  
  display: flex
  
  或
  
  display: grid
  
  容器内部的子元素添加
  
  z-index
- 使用
  
  transform
  
  、
  
  filter
  
  、
  
  clip-path
  
  或
  
  perspective
- 使用
  
  isolation: isolate
  
  显式创建 context
  
  （很快会讲到更多！）

如果你好奇，可以在 MDN 上查看[创建 stacking context 的完整列表](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Positioning/Understanding_z_index/The_stacking_context)。

## 调试 stacking context

Stacking context 是很多麻烦的来源。

我在 Khan Academy 工作时，我们的 modal 和网站 header 经常出现回归问题；无论我们把 modal 的 `z-index` 设置得多么夸张，那个烦人的 header 总会从上面冒出来。

在这个课程平台上，早期 beta 用户也发现过类似问题：

无论你经验多丰富，偶尔都会遇到这类问题。好消息是，只要结合正确的知识、经验和工具，我们就可以轻松解决这些问题。

后面的课程中，我们会继续学习 stacking context，但我想先介绍一个*非常*好用的工具：[**CSS Stacking Context Inspector**](https://github.com/andreadev-it/stacking-contexts-inspector)。

这是一个免费的 Chrome/Firefox 扩展，可以回答关于任意单个元素的几个关键问题：

- 这个元素属于哪个 stacking context？
- 它自己会创建 stacking context 吗？
- 如果它使用了
  
  z-index
  
  属性，它生效了吗？如果没有，为什么？
- 相对于同一 stacking context 中的其他元素，它位于哪里？

安装 CSS Stacking Context Inspector：

- Chrome 版本
- Firefox 版本

