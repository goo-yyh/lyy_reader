# Overflow

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/14-overflow

设计师制作 mockup 时，往往会对我们要处理的数据类型做一些假设；例如，他们可能假设所有名字都少于 20 个字符。

作为 JS 开发者，我们知道这些假设一旦遇到真实数据就不会幸存。😅

举个有趣的例子：你可能听说过 Pablo Picasso，这位世界闻名的西班牙艺术家，以奇特的几何脸闻名。但你知道他的全名吗？如下：

> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso

祝你好运，把*这个*塞进表格单元格里！

这一节讨论 **overflow**，也就是内容无法放进父元素 content box 时发生的情况。

下面是一个快速示例：

```html
<style>
  .info {
    max-height: 100px;
    border: 3px solid;
  }
</style>

<div class="info">
  <strong>Name:</strong> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
```

通常，块级元素具有*可变高度*，所以它们可以按需增长来容纳子元素。但当我们通过设置具体值来约束高度时，就创建了一个无法满足的条件。

浏览器的解决方式是让内容溢出边界，但在 flow 计算中不把它计入。如果我们在那个 `name` 盒子下面添加一些额外内容，你会看到*溢出对布局没有影响*，最终得到一大团重叠文本：

```html
<style>
  .info {
    max-height: 100px;
    border: 3px solid;
  }
</style>

<div class="info">
  <strong>Name:</strong> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
<div class="info">
  <strong>Born:</strong> 25 October 1881
</div>
```

为了帮助我们处理这类情况，浏览器提供了一个属性：`overflow`。

## 可接受的值

`overflow` 默认是 `visible`，这允许元素内容超出其边界。下面看看其他选项。

### Scroll

如果我们知道内容会重叠，可以直接给它加上 `overflow: scroll` 声明：

```html
<style>
  .info {
    overflow: scroll;
    max-height: 100px;
    border: 3px solid;
  }
</style>

<div class="info">
  <strong>Name:</strong> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
<div class="info">
  <strong>Born:</strong> 25 October 1881
</div>
```

> 给 macOS 开发者的警告！
>
> 注意：取决于你的操作系统和外设，`overflow: scroll` 看起来可能非常不同！
>
> 在我的电脑上——一台配 trackpad 的 iMac——只有当我尝试在目标区域内滚动时，才会看到滚动条：
>
> 但如果我切换到有线鼠标，事情看起来就很不一样了：
>
> ![Visible scrollbars in both directions](../../images/03_rendering_logic_ii_11_01_visible_scrollbars_in_both_directions.png)
>

>
> 历史上，`overflow: scroll` 的默认行为是*始终*显示滚动条，但一些操作系统已经开始自行发挥。macOS 和某些 Linux 发行版会做“隐藏滚动条”的事情。
>
> 这看起来像是相对无害的变化，但在某些情况下影响可能很大。前端开发者和博主 [Maxime Heckel](https://twitter.com/MaximeHeckel) 就吃过这个亏，不小心添加了这些巨大的块状滚动条：
>
> ![A code snippet with scrollbars below every line](../../images/03_rendering_logic_ii_11_02_a_code_snippet_with_scrollbars_below_every_line.jpg)
>
> 好在 macOS 允许我们禁用滚动条隐藏。我们需要看到应用对大多数用户来说会是什么样子，这很重要！
>
> ![A screenshot of the macOS system preferences, showing a “Show scroll bars” setting](../../images/03_rendering_logic_ii_11_03_a_screenshot_of_the_macos_system_preferences_showing_a_show_scroll_bars_setting.png)
>
> 这有点遗憾——作为用户，我喜欢隐藏滚动条！但归根结底，这是一个小小的牺牲，可以让我们把工作做得更好。

严格来说，`overflow` 是两个不同属性的简写：

- overflow-x
- overflow-y

当我们传入单个值时，横轴和纵轴都会使用这个值。不过如果我们只想允许一个方向滚动，可以写得更精确：

```html
<style>
  .info {
    overflow-y: scroll;
    max-height: 100px;
    border: 3px solid;
  }
</style>

<div class="info">
  <strong>Name:</strong> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
<div class="info">
  <strong>Born:</strong> 25 October 1881
</div>
```

这可以工作，但还有另一个选项！

### Auto

`overflow: auto` 会像 `overflow: scroll` 一样添加滚动条，但*只有在内容溢出时才添加*。这是一种两全其美的情况。

当内容溢出时，它看起来就像 `overflow-y: scroll`：

```html
<style>
  .info {
    overflow: auto;
    max-height: 100px;
    border: 3px solid;
  }
</style>

<div class="info">
  <strong>Name:</strong> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
<div class="info">
  <strong>Born:</strong> 25 October 1881
</div>
```

内容之所以溢出，是因为 `.info` wrapper 有受限高度。如果我们移除 `max-height` 声明，容器会增长，滚动条会消失：

```html
<style>
  .info {
    overflow: auto;
    border: 3px solid;
  }
</style>

<div class="info">
  <strong>Name:</strong> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
<div class="info">
  <strong>Born:</strong> 25 October 1881
</div>
```

实践中，我们经常不知道某个元素是否应该有滚动条：浏览器窗口有各种形状和尺寸（更不用说内容本身也可能是动态的！）。当我们知道某个元素*可能*溢出时，`overflow: auto` 是理想行为。

不过，我们不想*太*频繁使用这个属性。有时候，我们希望内容溢出容器边界，比如使用负 margin 或绝对定位时。只有在我们希望元素在内容放不下时拥有自己的滚动条时，才应该专门使用 `overflow: auto`。

> 为什么使用 overflow: scroll？
>
> 大多数情况下，`overflow: auto` 比 `overflow: scroll` 更好，但和所有事情一样，这里也有取舍。
>

>
> 在 `auto` 容器中，当内容增长到超过可用空间时，会发生一次布局位移；content box 会缩小约 15 像素，也就是滚动条宽度。
>
> 这可能有点突兀，所以如果你*知道*某个容器需要滚动，使用 `overflow-y: scroll` 可以带来更平滑的体验。
>
> 一个例子是任何带有 “Load more” 按钮的 UI。如果我们知道新增内容放不进容器，我喜欢一开始就显示滚动条。
>
> 我们会在[课程后面很久](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/10.04-scroll-optimization)讨论这个优化策略。

### Hidden

`overflow: hidden` 是一个极端选项；任何溢出容器的内容都会被擦除，对用户完全隐藏：

```html
<style>
  .info {
    overflow: hidden;
    max-height: 100px;
    border: 3px solid;
  }
</style>

<div class="info">
  <strong>Name:</strong> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
<div class="info">
  <strong>Born:</strong> 25 October 1881
</div>
```

为什么你会想这么做？我能想到两个主要原因：

1. Hidden overflow 是用省略号（…）截断文本的必要组成部分。我们会在
  
  第 6 模块
  
  中完整学习。
2. 我们可以出于艺术目的，在装饰元素上隐藏 overflow：

```html
<style>
  .wrapper {
    position: relative;
    height: 150px;
    border: 3px solid;
    border-radius: 8px;
  }
</style>

<div class="wrapper">
  <div class="flourish one"></div>
  <div class="flourish two"></div>
</div>
```

试着移除 `overflow: hidden`，你会注意到两件事：

1. 装饰性 blob 不再受到盒子的约束。
2. 我们引入了一个不想要的水平滚动条！

意外出现的水平滚动条非常糟糕。我们会在[第 5 模块](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/13-scrollburglars)学习如何识别并避免它们。

> 帮未来的自己一个忙
>
> 关于 `overflow: hidden`，事情是这样的。它常常被策略性地部署，用来解决特定问题。
>
> 例如，在这个课程平台中，我会把内容移过去，以便在移动端展示菜单：
>

>
> 我使用 `overflow: hidden` 来确保菜单打开时，课程内容不会迫使容器比屏幕更宽。
>
> 在我的源代码中，我添加了一段详细注释，准确解释了为什么使用这个属性：
>
> ```css
> .wrapper {
>   /*
>     On mobile, we shift the lesson-content 300px to the right,
>     off-screen. I want it to be truncated, so that we only see
>     a sliver of the content when the menu is open.
>   */
>   overflow: hidden;
> }
> ```
>
> 使用 `overflow: hidden` 时添加详细注释非常关键。否则，你永远不会记得为什么设置这个属性。如果你在重构时移除了它，不会马上显而易见地发现自己破坏了什么；它只在移动端造成问题，而这个应用主要是桌面端应用。
>
> **我的经验法则：** 使用这个声明时，总是添加注释。未来的你会感谢你。

### Clip

浏览器最近添加了另一个 `overflow` 值：`overflow: clip`。

大体上，`overflow: clip` 的工作方式就像 `overflow: hidden`：

```html
<style>
  .info {
    overflow: clip;
    max-height: 100px;
    border: 3px solid;
  }
</style>

<div class="info">
  <strong>Name:</strong> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
<div class="info">
  <strong>Born:</strong> 25 October 1881
</div>
```

为了理解 `clip` 和 `hidden` 之间的区别，我们需要深入 CSS 中的一个隐藏机制：*scroll containers*。我们会在下一课学习它们。

