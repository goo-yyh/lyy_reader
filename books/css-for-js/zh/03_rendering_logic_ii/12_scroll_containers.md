# Scroll Containers

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/14.1-scroll-containers

在 CSS 中，有一些“隐藏机制”：存在于语言内部、但对大多数开发者完全不可见的装置和概念。如果我们想*真正*理解 CSS 的工作方式，就必须学习这些机制。

其中一个机制就是 *scroll container*。

假设我们想实现类似这样的效果：

![Two decorative circles are cropped at the right edge of the container](../../images/03_rendering_logic_ii_12_01_two_decorative_circles_are_cropped_at_the_right_edge_of_the_container.png)

注意，这些圆在水平方向被裁剪，但允许在垂直方向溢出。

应该如何解决？也许我们可以利用 `overflow-x`，沿 X 轴隐藏 overflow？比如这样？

```css
.wrapper {
  /* Hide overflow in the X axis: */
  overflow-x: hidden;
  /* ...but allow it in the Y axis: */
  overflow-y: visible;
}
```

遗憾的是，这不起作用：

```html
<style>
  .wrapper {
    overflow-x: hidden;
    overflow-y: scroll;
    background: pink;
  }
</style>

<div class="wrapper">
  <div class="flourish one"></div>
  <div class="flourish two"></div>
</div>
```

嗯，看起来就像我们设置了 `overflow-y: scroll`。这里发生了什么？

**要理解这里发生了什么，我们需要学习 *scroll containers***

我喜欢把 scroll containers 想成英国科幻剧 *Dr. Who* 里的 *TARDIS*：外面看起来是普通大小的电话亭，里面却是一艘大飞船，以某种方式违背了物理规则。

当我们把 `overflow` 属性设置为 `scroll`、`hidden` 或 `auto` 时，就会创建一个这种“内部比外部更大”的神奇飞船空间。

例如，这个 `.wrapper` 元素是一个 150px 高的盒子，但它却以某种方式包含了一张大得多的图片，就像通往另一个维度的 portal：

```html
<style>
  .wrapper {
    height: 150px;
    overflow-y: auto;
  }
  .photo {
    display: block;
    width: 100%;
  }
</style>

<div class="wrapper">
  <img
    class="photo"
    alt="artistic shot of a building"
    src="https://courses.joshwcomeau.com/cfj-mats/architecture-julien-moreau.jpg"
  />
</div>
```

**问题在于：** 当容器变成 scroll container 时，它会管理*两个方向*上的 overflow。只要我们设置 `overflow-x` *或* `overflow-y`，它就会变成通往另一个维度的 portal，所有子元素/后代都会受到影响。

当一个子元素被放进 scroll container 中时，它*保证*这个子元素永远不会溢出它。它在 portal 的另一侧！一个子元素要么*在* scroll container 中，要么*不在*。我们不能在垂直/水平之间混搭。

**关键是，不管我们设置的是 `scroll`、`auto` 还是 `hidden`，这都成立。** 这 3 个值效果相同：都会创建 scroll container。

但等等……为什么 `hidden` 会创建 scroll container？`scroll` 和 `auto` 创建 scroll container 很合理，但 `overflow: hidden` 元素内部不能滚动啊！

**技巧在这里：** `overflow: hidden` 和 `overflow: scroll` 完全相同，*只是移除了滚动条。*

我不确定为什么它是这样实现的，但带有 `overflow: hidden` 的元素字面意义上就是一个禁用了默认滚动机制的 scroll container。

我可以证明。试着在这个 scroll container 中通过 Tab 键遍历链接：

```html
<style>
  .wrapper {
    height: 100px;
    background: pink;
    overflow: hidden;
  }
</style>

<div class="wrapper">
  <ol>
    <li><a href="/">Link one</a></li>
    <li><a href="/">Link two</a></li>
    <li><a href="/">Link three</a></li>
    <li><a href="/">Link four</a></li>
    <li><a href="/">Link five</a></li>
    <li><a href="/">Link six</a></li>
  </ol>
</div>
```

当你通过 Tab 键遍历链接时，容器应该会自动滚动：

也许没有任何可见滚动条，但它绝对仍然是 scroll container。我们可以通过 Tab 到交互元素来迫使它滚动。一个机灵的用户甚至可能写一些 JS 来以编程方式滚动这个容器！

所以，总结一下：

- 当我们使用
  
  overflow: scroll
  
  、
  
  overflow: auto
  
  或
  
  overflow: hidden
  
  时，会创建 scroll container。无论我们是在 X 轴、Y 轴还是两者上设置这个属性，都成立。
- Scroll container 就像通往口袋维度的 portal。当一个元素由 scroll container 包含时，它保证会被困在里面。它永远不会溢出 scroll container 的 4 个角。
- 设置
  
  overflow: hidden
  
  会创建 scroll container，然后隐藏滚动条。它遵循与
  
  overflow: scroll
  
  完全相同的规则。

但是，不要放弃希望！现代 CSS 提供了一个**闪亮的新方式**来解决这个问题。

## Overflow: clip

过去几个月中，一个新的 `overflow` 值逐渐进入浏览器：

```css
.box {
  overflow: clip;
}
```

`overflow: clip` 的工作方式很像 `overflow: hidden`，*但它不会创建 scroll container*。本质上，它的行为方式正是大多数开发者认为 `overflow: hidden` *应该*拥有的方式。它会在一个或两个方向上剪掉任何 overflow。

**我们可以用这个属性解决问题：**

```html
<style>
  .wrapper {
    overflow-x: clip;
    background: pink;
  }
</style>

<div class="wrapper">
  <div class="flourish one"></div>
  <div class="flourish two"></div>
</div>
```

如果你使用的是支持它的浏览器，应该会看到这个：

![Two decorative circles are cropped at the right edge of the container](../../images/03_rendering_logic_ii_12_02_two_decorative_circles_are_cropped_at_the_right_edge_of_the_container.png)

很酷，对吧？

使用 `overflow: clip` 时，不会创建 scroll container。任何溢出这个 containing block 边界的内容都会变得不可见。

从浏览器支持角度看，`overflow: clip` [已经被所有主流浏览器支持](https://caniuse.com/mdn-css_properties_overflow_clip)，并且自 2022 年末以来就是如此。在我 2024 年 11 月写下这段文字时，支持率已经达到 93.4%。对于这种视觉效果来说，我认为这是完全可以接受的支持水平；但在其他场景中，你可能希望再等一阵子再切换到 `overflow: clip`。

**不用 `overflow: clip` 能解决这个问题吗？** 当然可以！下一节中，我会分享自己多年来一直使用的 workaround。

> 祝福与诅咒
>
> `overflow: clip` 是 CSS 语言中的一个很棒补充，但有一些值得考虑的重要取舍。
>
> 例如，把我们的链接列表更新为使用 `clip`：
>
> ```html
> <style>
>   .wrapper {
>     height: 100px;
>     background: pink;
>   }
> </style>
>
> <div class="wrapper">
>   <ol>
>     <li><a href="/">Link one</a></li>
>     <li><a href="/">Link two</a></li>
>     <li><a href="/">Link three</a></li>
>     <li><a href="/">Link four</a></li>
>     <li><a href="/">Link five</a></li>
>     <li><a href="/">Link six</a></li>
>   </ol>
> </div>
> ```
>
> 因为没有创建 scroll container，最后几个链接在获得焦点时不会变得可见。当我们通过 Tab 键遍历列表时，焦点指示器会变得不可见，我们完全不知道自己选中了什么。
>
> `overflow: hidden` 有内置护栏：链接、按钮和表单输入这类交互元素在获得焦点时会变得可见，但使用 `overflow: clip` 时我们会失去这些护栏。责任落在我们自己身上：需要跨不同设备和屏幕尺寸测试，确保没有意外构建出不可用的东西！

> 本课程后续
>
> 我最初创建这门课时，`overflow: clip` 还没有很好的浏览器支持。因此，在未来课程中可能会有一些地方我使用 `overflow: hidden` 而不是 `overflow: clip`。
>
> 这不应该被理解为有意选择，而是一个在 `overflow: clip` 成为选项之前做出的选择。

## Workaround

假设我们不想使用 `overflow: clip`，因为我们想要一个能覆盖 100% 用户的方案。

我会这样解决：

```html
<style>
  html, body {
    height: 100%;
  }
  .outer-wrapper {
    overflow-x: hidden;
    /*
      Adding a border so you can see the
      size/shape of this container:
    */
    border: 2px dashed silver;
  }
  .wrapper {
    background: pink;
  }
</style>

<div class="outer-wrapper">
  <div class="wrapper">
    <div class="flourish one"></div>
    <div class="flourish two"></div>
  </div>
  <p>Hello world</p>
</div>
```

**它的工作方式是：** 我创建了一个新的父级 `.outer-wrapper`，用银色虚线边框标出来。*这个*元素会负责隐藏 overflow。而且它会包住页面上的*所有其他东西*。

我们的粉色盒子 `.wrapper` 不再尝试隐藏 overflow。它不再创建 scroll container。

现在，你可能会想：**当容器填满时，这仍然不会添加垂直滚动条吗？** 如果我里面有一堆东西怎么办？

好，我们来试试：

```html
<style>
  html, body {
    height: 100%;
  }
  .outer-wrapper {
    overflow-x: hidden;
    min-height: 100%;
    /*
      Adding a border so you can see the
      size/shape of this container:
    */
    border: 2px dashed silver;
  }
  .wrapper {
    background: pink;
  }
</style>

<div class="outer-wrapper">
  <div class="wrapper">
    <div class="flourish one"></div>
    <div class="flourish two"></div>
  </div>
  <h2>
    What is Lorem Ipsum?
  </h2>
  <p>
    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
  </p>
  <h2>
    Where does it come from?
  </h2>
  <p>
    Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.
  </p>
  <p>
    The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.
  </p>
  <p>
    Source: https://www.lipsum.com/
  </p>
</div>
```

这里的技巧是：**scroll container 只在存在 overflow 时才滚动。** 因为 `.outer-wrapper` 没有受限高度，容器可以自由地按需增长或收缩。只要我没有显式设置类似 `height: 400px` 的东西，就不会得到尴尬的滚动条。

在第 1 模块中，我们讨论过 `width` 和 `height` 的不同；height 会[沿树向下](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-height)计算自己的高度。因此，我们往 `.outer-wrapper` 放入更多东西时，它会持续增长。

换句话说：scroll container 只有在*内部尺寸*超过*外部尺寸*时才开始滚动。只要外部尺寸可以继续增长，就不会发生这种情况。

