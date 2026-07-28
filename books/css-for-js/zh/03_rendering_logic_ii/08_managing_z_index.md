# 管理 z-index

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/08-reducing-z-index

说到 CSS，最常见的挫败感之一就是陷入“z-index 大战”。

事情通常是这样发生的：你有一个元素渲染在另一个元素后面，但你希望它位于前面。于是你给它选了一个更大的 z-index 值，比如 100，问题解决了。后来，又有另一个元素需要更高，于是你选择了一个更高的随意值。这个过程一遍又一遍重复。随着应用逐渐成熟，数字越来越大。就像 z-index 通胀一样。

好消息是：我们不必玩这种游戏！

在某些情况下，我们可以避免设置 z-index，改为依赖 DOM 顺序。在另一些情况下，我们可以把层打包进一个隔离的 stacking context 中。

下面来看一些减少 z-index 痛苦的策略。

## 交换 DOM 顺序

假设我们有一张卡片，并且想在卡片后面撒一些装饰性 blob：

![A card sitting in front of 4 decorative blobs](../../images/03_rendering_logic_ii_08_01_a_card_sitting_in_front_of_4_decorative_blobs.png)

我们会使用绝对定位把这些形状放在卡片周围。代码可能看起来像这样：

```html
<style>
  .wrapper {
    /* Create a containing block */
    position: relative;
  }
  .card {
    position: relative;
    z-index: 2;
  }
  .decoration {
    position: absolute;
    z-index: 1;
  }
</style>

<div class="wrapper">
  <div class="card">
    Hello World
  </div>
  <img
    alt=""
    src="/decorative-blob-1.svg"
    class="decoration"
    style="top: -20px; left: -70px;"
  />
  <img
    alt=""
    src="/decorative-blob-2.svg"
    class="decoration"
    style="top: -50px; left: -10px;"
  />
  <!-- Other blobs omitted for brevity -->
</div>
```

我们希望卡片位于 blob 前面，所以给它一个更高的 z-index。

但是！如果我们切换这些 DOM 节点的顺序，就完全不需要使用 z-index：

```html
<style>
  .wrapper {
    position: relative;
  }
  .card {
    position: relative;
  }
  .decoration {
    position: absolute;
  }
</style>

<div class="wrapper">
  <img
    alt=""
    src="https://courses.joshwcomeau.com/cfj-mats/decorative-blob-1.svg"
    class="decoration"
    style="top: -20px; left: -70px;"
  />
  <img
    alt=""
    src="https://courses.joshwcomeau.com/cfj-mats/decorative-blob-2.svg"
    class="decoration"
    style="top: -50px; left: -10px;"
  />
  <img
    alt=""
    src="https://courses.joshwcomeau.com/cfj-mats/decorative-blob-3.svg"
    class="decoration"
    style="bottom: -80px; right: -50px;"
  />
  <img
    alt=""
    src="https://courses.joshwcomeau.com/cfj-mats/decorative-blob-4.svg"
    class="decoration"
    style="bottom: 50px; right: -120px;"
  />
  <div class="card">
    Hello World
  </div>
</div>
```

如果我们没有指定 z-index，浏览器会根据 DOM 顺序绘制 positioned 元素。因此，只要我们的卡片使用 positioned layout（通过 `position: relative`），并且位于 blob *之后*，它就会被绘制在上方。这在各种浏览器和设备上都成立。

（CSS 规则可以按任何顺序放置；唯一重要的是 HTML 元素的顺序。）

> 小心使用这个策略！
>
> 交换 DOM 顺序来控制渲染可能是一个非常有用的技巧，但它并不总是合适。
>
> 当我们交换两个 DOM 节点的顺序时，也会交换它们在 tab index 中的顺序。对于使用键盘导航的人来说，他们会*基于 DOM 顺序*遇到元素。
>
> 在上面的例子中，这不是问题，因为装饰图片不可交互。无论它们在 DOM 中哪里，键盘用户都会直接跳过它们。
>
> 但如果我们交换的是包含*交互式*元素的元素顺序——链接、按钮、表单输入——它会给键盘导航用户带来突兀的体验。

## 隔离的 stacking context

假设我们正在构建一个“pricing”页面。

我们实现收到的设计，最终得到如下 UI：

![3 pricing cards side-by-side](../../images/03_rendering_logic_ii_08_02_3_pricing_cards_side_by_side.png)

我们已经准备好发布了，这时 PM 走到桌边说：“你好——市场团队希望我们做一个改动……”

新的设计通过让 “pro” 方案浮起来，位于另外两张卡片上方，从而强调它：

![3 pricing cards side-by-side, with the center card elevated above](../../images/03_rendering_logic_ii_08_03_3_pricing_cards_side_by_side_with_the_center_card_elevated_above.png)

我们可以用类似 Flexbox 的东西渲染这种 UI，但会遇到一个问题：默认情况下，元素会根据 DOM 顺序堆叠。我们最终会强调错误的卡片：

![3 pricing cards side-by-side, but with a shadow bug, highlighted with an annotation](../../images/03_rendering_logic_ii_08_04_3_pricing_cards_side_by_side_but_with_a_shadow_bug_highlighted_with_an_annotation.png)

不幸的是，我们不能使用前面学到的 DOM 顺序交换技巧——它会弄乱键盘 tab 顺序。所以改用 `z-index`，给中间卡片一个更高的 z-index 值，让它显示在上方：

```html
<style>
  .card {
    position: relative;
    z-index: 1;
  }
  .primary.card {
    z-index: 2;
  }
</style>

<section class="pricing">
  <article class="card">
    <!-- Stuff omitted -->
  </article>
  <article class="primary card">
    <!-- Stuff omitted -->
  </article>
  <article class="card">
    <!-- Stuff omitted -->
  </article>
</section>
```

我们测试这段代码，效果很好！中间卡片位于上方。于是我们带着满足感把它发布到生产环境。但一个小时后，我们收到客户成功团队发来的 Slack 消息：

“嘿，我觉得你最近的部署弄坏了什么东西……”

我们检查了一下，果然，有些非常奇怪的事情正在发生：

我们忘了网站的 sticky header！而且很怪的是，它正好滑到了卡片*之间*。

原因是：这些卡片和那个 header **都在同一个 stacking context 中**。它们的 z-index 值会被比较并应用。而刚好，header 和我们的主卡片共享同一个 z-index 值。

下面是导致这个 bug 的 HTML/CSS 的更完整视图：

```html
<style>
  header {
    position: fixed;
    z-index: 2;
  }

  .card {
    position: relative;
    z-index: 1;
  }
  .primary.card {
    z-index: 2;
  }
</style>

<header>Synergistic Inc.</header>
<main>
  <section class="pricing">
    <article class="card">
      <!-- Stuff omitted -->
    </article>
    <article class="primary card">
      <!-- Stuff omitted -->
    </article>
    <article class="card">
      <!-- Stuff omitted -->
    </article>
  </section>
</main>
```

两侧卡片的 `z-index` 是 1，所以它们会滑到 header 后面。但主卡片和 header 的 `z-index` 都是 2。由于主卡片在 DOM 顺序中出现得更晚，它会显示在上方。

为了解决这个问题，我们需要**创建一个隔离的 stacking context**。如果能把这 3 张卡片打包到自己的 context 中，就能保证它们全都会滑到 header 后面。

一种做法是给 `.pricing` wrapper 一个 `position` 和 `z-index`：

```css
.pricing {
  position: relative;
  z-index: 1;
}
```

这两个属性会创建一个 stacking context，把内部所有元素*压平*。这意味着这些元素会*作为一个整体*位于 header 上方或下方，但它们不可能与其他元素交错穿插。

即使在这个组*内部*发生 z-index 通胀，也没关系：即使有 10 张卡片、10 个不同 z-index 值，这些值在该 context 外部都没有意义。

这是对抗 z-index 大战时的关键策略。通过有意地把分层元素打包进 stacking context，我们减少了带有 z-index 值的“顶层”元素数量。

但还有一件事让这个策略变得更好。

### isolation 属性

与其给 `.pricing` 选择器添加 `position: relative; z-index: 1;`，我们可以这样做：

```css
.pricing {
  isolation: isolate;
}
```

`isolation` 属性只做 1 件事：创建一个 stacking context。

它同样会压平所有子元素，但不要求我们同时给父元素设置 `z-index`。这是创建 stacking context 时影响最小的方式。

在组件驱动框架的时代，这尤其有价值。我们的应用可能有一个 `Pricing` 组件来渲染这组卡片，并且我们可能会在多个地方使用这个组件。这样一来，我们就不会指定一个需要在*所有地方*使用的 z-index 值。

自从发现 `isolation` 属性以来，我一直大量使用它。每当组件内部的子元素应用了 `z-index` 值，我都会给组件的父元素添加 `isolation: isolate`。这能保证我们不会看到奇怪的“滑到中间”bug，比如前面 sticky header 的例子。但它完全不会导致 z-index 通胀，也不会迫使我选择一个值。

Tailwind 的创建者 Adam Wathan 也类似地[发现了它的价值](https://twitter.com/adamwathan/status/1413172824487907333)，并为这个库添加了一个 `isolate` 工具类。

下面是我们一直讨论的代码的可实时编辑版本。自己玩一下，看看它如何工作！

```html
<style>
  header {
    position: fixed;
    z-index: 2;
  }
  .pricing {
    /*
      Try removing me, and then
      scroll the page.
    */
    isolation: isolate;
  }
  .card {
    position: relative;
    z-index: 1;
  }
  .primary.card {
    z-index: 2;
    margin: -32px -16px;
  }
</style>

<header>
  Synergistic Inc.
</header>
<section class="pricing">
  <article class="card">
    <h2>Starter</h2>
    <div class="price">$29</div>
    <p>For personal projects.</p>
    <ul>
      <li>3 projects</li>
      <li>100gb monthly transfer</li>
      <li>20gb storage</li>
      <li>No support</li>
    </ul>
    <button>Buy Now</button>
  </article>
  
  <article class="primary card">
    <h2>Pro</h2>
    <div class="price">$99</div>
    <p>For small businesses looking to grow. Our most popular plan for ambitious organizations.</p>
    <ul>
      <li>10 projects</li>
      <li>500gb monthly transfer</li>
      <li>1tb storage</li>
      <li>Email customer support</li>
    </ul>
    <button>Buy Now</button>
  </article>
  
  <article class="card">
    <h2>Enterprise</h2>
    <div class="price">Contact Us</div>
    <p>For large orgs.</p>
    <ul>
      <li>Unlimited projects, transers, storage.</li>
      <li>Dedicated phone & email support</li>
    </ul>
    <button>Buy Now</button>
  </article>
</section>
```

> Flexbox?
>
> 这个片段使用了一些我们还没见过的 CSS，比如 Flexbox 和 fixed positioning。我们很快会更深入地学习这些内容。
>
> 不过这里有一个有趣的交互：即使 `.card` 元素没有设置 `position: relative`，它们也可以使用 `z-index`！
>
> 这是因为 Flexbox 算法使用 `z-index` 属性的方式，和 Positioned layout 算法一样。`z-index` 在 Flow layout 中不起作用，但在 Flexbox 中起作用（Grid 也是如此）。
>
> 我们会在第 4 模块进一步学习 [Flexbox 如何与其他布局模式交互](https://courses.joshwcomeau.com/css-for-js/04-flexbox/11-flex-interactions#flexbox-and-z-index)。

> 浏览器支持
>
> 所有现代浏览器都支持 `isolation`，但 Internet Explorer 不支持。如果你需要支持 IE，就需要找另一种方式创建 stacking context。可以查看 [MDN 上的完整列表](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Positioning/Understanding_z_index/The_stacking_context#The_stacking_context)*。

