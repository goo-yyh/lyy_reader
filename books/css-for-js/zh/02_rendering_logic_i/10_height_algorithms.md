# 高度算法

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-height

我们已经看过 Flow layout 中宽度是如何计算的，那么高度呢？

在某些方面，它的工作方式是一样的。把一个元素的 `height` 设置为 `50%`，会强制该元素占据父元素内容区域的一半：不多也不少。

在另一些方面，它们又相当不同。块级元素默认的“宽度”行为是填满所有可用宽度，而默认的“高度”行为则是在容纳所有内容的前提下尽可能*小*；它更接近 `width: min-content`，而不是 `width: auto`！

另外，我们往往会把高度视为比宽度“更动态”。我们可能很自然地把主内容容器设置为最大宽度 750px，但通常不会用同样的方式处理高度；我们希望设计能同时适配 200 个词和 20,000 个词的内容。即使页面内容完全相同，我们也会预期容器在手机屏幕上更高，在桌面显示器上更矮。

一般来说，我们要避免设置固定高度，否则可能会遇到这样的情况：

```html
<style>
  section {
    height: 100px;
    max-width: 300px;
    border: solid;
  }
</style>

<section>
  <p>
    Constraining height is generally a bad idea, because we usually don't know how much space the element's content will take up! This paragraph is breaking out of its box, because we've constrained its height to just 100 pixels.
  </p>
</section>
```

对于这类布局容器来说，设置固定高度通常不是好主意。但如果我们想设置一个*最小*高度呢？

例如，假设我们有一个包住整个应用的元素。如果某个页面内容不多，整个应用可能不到窗口高度的 100%。如果我们希望它*至少*占据 100% 的可用空间，该怎么办？

![Illustration of a website with a lot of content and a footer stuck to the bottom of the screen](../../images/02_rendering_logic_i_10_01_illustration_of_a_website_with_a_lot_of_content_and_a_footer_stuck_to_the_bottom_of_the_screen.png)

![Illustration of a website with a bit of content and a footer stuck to the bottom of the screen](../../images/02_rendering_logic_i_10_02_illustration_of_a_website_with_a_bit_of_content_and_a_footer_stuck_to_the_bottom_of_the_screen.png)

我们的目标是让 `.wrapper` 元素不小于可用高度的 100%。但 `min-height: 100%` 并不起作用：

```html
<style>
  .wrapper {
    min-height: 100%;
    border: solid;
  }
</style>

<section class="wrapper">
  <p>
    I'm not very tall!
  </p>
</section>
```

**你是否试过使用基于百分比的高度，却发现它似乎完全没有效果？** 在这一课里，我们会看看为什么会发生这种情况。

如前所述，元素在高度方面的默认行为是尽可能*小*，只要能容纳子元素即可。

我们的 `section` 位于 `<body>` 标签内部，因此当我们设置基于百分比的 height 或 min-height 时，这个百分比会基于父元素的高度。`<body>` 并没有设置具体高度，这意味着它会使用默认行为：尽可能保持较短，同时仍然容纳所有子元素。

换句话说，我们有一个无法满足的条件：我们告诉 `<section>` 要成为 `<body>` 的某个百分比，而 `<body>` 又想根据 `<section>` 来确定自身尺寸。它们都在看向彼此寻找依据。

**这是一个非常常见的困惑来源。** Flexbox 或 Grid 也不会修复它；这些工具帮助我们控制容器里的内容，但容器本身仍然需要从某处获得高度！

修复方法如下：

- 在主元素之前的每一个元素上设置
  
  height: 100%
  
  （包括
  
  html
  
  和
  
  body
  
  ）
- 在那个 wrapper 上设置
  
  min-height: 100%
  
- 不要试图在这个 wrapper 内继续使用基于百分比的高度

当 `html` 被赋予 `height: 100%` 时，它会占据视口的高度。这就是我们的基准。`body` 标签的 100% 会基于这个基准尺寸。

到了 wrapper 时，我们想使用 `min-height`。这样，最小尺寸等于视口高度，但如果内容需要，它仍然可以溢出并占据更多空间。

代码如下：

```html
<style>
  html, body {
    height: 100%;
  }
  .wrapper {
    min-height: 100%;
    border: solid;
  }
</style>

<div class="wrapper">
  <p>
    I fill the viewport now!
  </p>
</div>
```

> App wrapper 注意点
>
> React 这类 JavaScript 框架会把我们的应用渲染到一个容器元素里。为了让基于百分比的高度生效，我们需要给这个 wrapper 添加 `height: 100%`！
>
> 如果你使用 create-react-app，这个 wrapper 的 ID 是 `root`。在 Next.js 中，它是 `__next`。
>
> 下面是这两个框架中可以如何解决这个问题的示例：
>
> ```css
> html,
> body,
> #root, /* for create-react-app */
> #__next /* for Next.js */ {
>   height: 100%;
> }
> ```
>
> 注意，这并不是 React 专属的问题。我们需要为根 `html` 标签和想拉伸到屏幕 100% 高度的元素之间的*每一个*元素都包含对应选择器。

不过，我不想让这些细节分散你对核心结论的注意力，因为它非常重要：**默认情况下，宽度会沿树向*上*看，而高度会沿树向*下*看。** 一个元素的宽度根据其*父元素尺寸*计算，而元素的*高度*根据其*子元素*计算。

说到高度时，父元素会像真空包装的食物袋一样，围着子元素“收缩包裹”起来。

我们可以通过指定显式值来覆盖这个默认行为。例如，`width: 300px` 和 `height: 500px` 不会沿树向上或向下看；它们不需要计算任何东西，因为我们给了它一个具体值！所以，我这里特指的是我们*没有*设置 `width`/`height` 的情况。

> vh 单位又如何？
>
> 你可能熟悉 `vh` 单位，这是一个正是为这个目的设计的单位。如果你设置 `height: 100vh`，你的元素会从视口尺寸继承高度。
>
> 不幸的是，由于移动设备的存在，这个单位并不*完全*按我们通常希望的方式工作。
>

>
> 当你在移动设备上滚动时，地址栏和底部控制栏会滑走，把空间让给内容。这意味着在移动设备上滚动会改变视口高度。
>
> 为了避免 UI 闪烁问题，iOS Safari 和 Chrome Android 这类浏览器会把 `vh` 设为滚动后的*最大视口高度*。这意味着页面首次加载时，`100vh` 实际上会比可视区域高出不少。
>
> 如果你想亲自看看，这里有一些 demo。可以在手机上试试！
>
> - courses.joshwcomeau.com/demos/full-height-vh
> - courses.joshwcomeau.com/demos/full-height-percentage
>
> **如今，我们可以使用一些没有这个问题的新单位。** 尤其是 `svh` 单位（“Small Viewport Height”）始终对应*较短*的视口尺寸，也就是初始压缩视口。
>
> 在你希望元素高度等于视口的场景中，我的建议是这样写：
>
> ```css
> .element {
>   height: 100vh; /* Fallback for older browsers */
>   height: 100svh;
> }
> ```
>
> 这个单位已经在[所有现代浏览器](https://caniuse.com/viewport-unit-variants)中可用，但为旧版浏览器提供 fallback 仍然是好习惯。
>
> 了解基于百分比的高度如何工作仍然很有价值，因为有些时候你想使用的是父容器尺寸，而不是视口尺寸。但希望这个新的 `svh` 单位能派上用场！

## 那页脚怎么办？

前面我们谈过一种常见 UI 挑战：让页脚停在底部：

![Illustration of a website with a lot of content and a footer stuck to the bottom of the screen](../../images/02_rendering_logic_i_10_03_illustration_of_a_website_with_a_lot_of_content_and_a_footer_stuck_to_the_bottom_of_the_screen.png)

![Illustration of a website with a bit of content and a footer stuck to the bottom of the screen](../../images/02_rendering_logic_i_10_04_illustration_of_a_website_with_a_bit_of_content_and_a_footer_stuck_to_the_bottom_of_the_screen.png)

拥有一个满高容器是一个重要的*前置条件*，但我们还没有看到完成这个问题所需的工具。归根结底，本模块的目标是让你熟悉 Flow layout 中的高度算法，理解为什么 `height` 和 `min-height` 有时不会按预期工作。

具体来说，为了解决这个问题，我们需要使用 Flexbox。Flexbox 是[后续模块](https://courses.joshwcomeau.com/css-for-js/04-flexbox)的主题，我们会看到如何用它解决这个问题以及许多其他问题。

我知道悬念并不好玩，所以这里直接给出解决方案。如果现在看不懂也不用担心：过不了多久，你就会成为 Flexbox 高手 😄

```html
<style>
  html, body {
    height: 100%;
  }
  .wrapper {
    display: flex;
    flex-direction: column;
    min-height: 100%;
  }
  footer {
    border: solid hotpink;
    padding: 8px;
    margin-top: auto;
  }
</style>

<div class="wrapper">
  <p>
    I fill the viewport!
  </p>
  <footer>I'm at the bottom</footer>
</div>
```

这个问题也可以用*绝对定位*解决，我们会在第 2 模块看到它。不过我不推荐这种方法：除非你*非常*小心并使用一些 hacky workaround，否则页脚可能会“覆盖”其他内容。

