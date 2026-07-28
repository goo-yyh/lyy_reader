# Sticky Positioning

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/15-sticky

`position: sticky` 是这个团队里最新加入的成员。它的想法是：当你滚动时，某个元素可以“粘”到边缘。在那个时刻，它会从相对定位过渡到固定定位。

除了设置 `position: sticky`，你还需要至少选择一条要粘住的边（top、left、right、bottom）。最常见的是使用 `top: 0px`（或 `top: 0`；当值为 0 时单位可选）。

```html
<style>
  .sticky-ball {
    position: sticky;
    top: 0;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: deeppink;
  }
  /*
    Artificially boost the size of the
    "body", so that the frame can be
    scrolled.
  */
  html, body {
    height: 150%;
    padding: 48px;
  }
</style>

<div class="sticky-ball"></div>
<p>Scroll within this white box!</p>
```

`position: sticky` 有很多微妙之处。我们逐个看一些细节。

## 留在自己的盒子里

`position: sticky` 一个经常被忽视的方面是，元素永远不会跟随滚动离开它的父容器。Sticky 元素只会在它的容器可见时粘住。

在下面的例子中，一直滚到最底部，注意粉色圆永远不会离开黑色矩形：

```html
<style>
  .sticky-ball {
    position: sticky;
    top: 0;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: deeppink;
  }

  .wrapper {
    height: 50%;
    margin-top: 25%;
    margin-bottom: 100%;
    border: 4px solid;
  }
  html, body {
    height: 165%;
  }
</style>

<div class="wrapper">
  <div class="sticky-ball"></div>
</div>
```

几年前，我在为自己创建的 portfolio 中使用过这个效果。注意每个 section 的 header 如何保持贴近它的内容：

下面是这个效果可以如何构建的示例。注意它使用了一点 Flexbox 来组织布局。我们会在第 4 模块深入讲 Flexbox。

```html
<style>
  section h2 {
    position: sticky;
    top: 0;
  }
</style>

<section>
  <h2>Section 1</h2>
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque elementum scelerisque elit in convallis. In ut urna in libero venenatis facilisis ut sit amet velit. Nunc tempor arcu id orci mollis, eget ornare nisl pellentesque.</p>
</section>
<section>
  <h2>Section 2</h2>
  <p>Ut mattis nunc id sem fermentum tincidunt. Nam consequat augue justo. Mauris ut magna mattis, ullamcorper massa vitae, lacinia nisl. Donec pretium non massa et tincidunt. Donec sed laoreet metus. Aliquam tincidunt ultrices libero pretium dictum. Praesent nec consequat turpis. Praesent placerat nec justo at eleifend.</p>
</section>
<section>
  <h2>Section 3</h2>
  <p>Vestibulum ut pellentesque dolor. In volutpat ultrices magna a lacinia. Nunc at leo eros. Pellentesque imperdiet, lectus vitae commodo feugiat, neque nibh iaculis risus, a eleifend neque dolor a mauris.</p>
</section>
```

这个效果很酷，因为它会让眼睛相信每个 heading “知道”要在下一个 heading 前停住。实际上，每个 heading 都在一个盒子里，无法离开那个盒子。

给每个 `section` 加上 border，就能揭示真相。

## Offset

如我们所见，每个 `position` 值都会改变 `top`/`left`/`right`/`bottom` 的工作方式：

- 使用相对定位时，元素会从自然的 in-flow 位置发生偏移
- 使用绝对定位时，元素会与 containing block 的边缘保持距离
- 使用固定定位时，元素会基于视口调整

使用 sticky positioning 时，这些值控制的是“粘住点”，也就是最小间距。

如果希望它紧贴边缘，可以设置为 `0px`；也可以选择一个更大的数字，给它一些呼吸空间。甚至可以使用负数！

```html
<style>
  .sticky-ball {
    position: sticky;
  }
  .sticky-ball.one {
    top: 25px;
  }
  .sticky-ball.two {
    top: 0px;
  }
  .sticky-ball.three {
    top: -25px;
  }
</style>

<div class="wrapper">
  <div class="sticky-ball one"></div>
  <div class="sticky-ball two"></div>
  <div class="sticky-ball three"></div>
</div>
```

这对我来说确实有点奇怪。通常，我们会想象 `top` 这类方向属性会推动元素，影响它在页面上的位置。不过在 sticky positioning 中，一切都围绕“粘住点”。`top` 设置的是元素距离视口顶部的最小距离。

很多情况下，我们会希望使用 `top: 0px`，让元素正好粘在视口顶部，但可以根据想要的效果选择不同的值。

## 不是无实体的

前面我们看到，absolute 和 fixed 元素是“无实体的”——它们不会占据任何空间，就像全息影像一样。如果它们有 static 或 relative 的兄弟元素，这些兄弟元素会像 absolute/fixed 元素不存在一样定位。

Sticky 元素在这方面像 relative 或 static 元素；它们会按 in-flow 方式布局。它们占据真实空间，并且即使元素在滚动中粘到边缘，这片空间仍然会被占用。

把下面的 `.main.box` 元素在 fixed 和 sticky 之间切换，**注意它的兄弟元素和父容器如何变化：**

```html
<style>
  .main.box {
    /* Change me to “fixed”! */
    position: fixed;
    top: 0;
  }
</style>

<div class="wrapper">
  <div class="main box"></div>
  <div class="box"></div>
  <div class="box"></div>
</div>
```

当我们把粉色盒子改为 `position: fixed` 时，其他盒子会上移来填补空间，父元素会缩小到原来高度的一半。

Sticky 元素被视为 “in-flow”，而 fixed 元素不是。

## 水平粘性

Sticky positioning 几乎总是和垂直滚动一起使用，但它不一定只能如此！下面是一个同时具备垂直和水平粘性的例子：

```html
<style>
  .main.box {
    /* Change me to “fixed”! */
    position: fixed;
    top: 0;
  }
</style>

<div class="wrapper">
  <div class="main box"></div>
  <div class="box"></div>
  <div class="box"></div>
</div>
```

## Sticky positioning 和浏览器支持

令人高兴的是，所有主流浏览器都[支持 `position: sticky`](https://caniuse.com/css-sticky)。

你可能听说过 sticky（甚至 fixed！）positioning 在移动端有 bug。确实有一段时间，尤其是 iOS Safari 对它支持不好……但那些日子早就过去了。**你可以放心地在 iOS 和 Android 上使用 sticky positioning。**

很长一段时间里，`position: sticky` 在 Chrome 中无法很好地配合 HTML table：具体来说，你不能把 `<thead>` 或 `<tbody>` 设置为 sticky，而必须设置单个单元格（而且还有点不稳定）。好在 Chrome 91 已经解决了这个问题；[sticky tables 现在可以在所有主流浏览器中工作了！](https://twitter.com/chriscoyier/status/1400897989842030593)

