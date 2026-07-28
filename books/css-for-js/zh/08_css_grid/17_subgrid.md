# 子网格

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/18-subgrid

喜欢 Flexbox, CSS Grid 传统上是父母/子女之间的交易;父母确定交易的布局,儿童参与。

这很好 Flexbox将儿童置于首要轴线上, CSS Grid有些情况下,如果我们能通过一个网格结构 DOM 这样像孙子这样的深沉的元素 就可以使用同样的网格布局

**This is the big idea behind subgrid.** 这是最近增加的 CSS Grid 这才是 *way* 更强壮 起初我并没意识到,

我给你看一些 *very* 在接下来的几场课上, 我们可以做一些很酷的事情, 但现在,让我们集中关注基本知识。

## 基本要素

假设我们要执行以下模型:

![Mockup of a portfolio UI. On the left, there's a gray box with a heading and some smaller text. On the right, there's a collection of 6 pieces of artwork. The whole thing is arranged in a 4 by 2 grid, with the gray box on the left spanning two rows.](../../images/08_css_grid_17_01_mockup_of_a_portfolio_ui_on_the_left_there_s_a_gray_box_with_a_heading_and_some.png)

我们可以使用一个平面网格来创建这种布局,不需要子网格. 以下是快速执行:

> 不响应布局
>
> 为了让事情尽可能简单,这种布局完全没有反应. 由于您正在用较小的屏幕在设备上观看, 您可能必须横向滚动以查看此课中的一些布局 。

如果我们检查一下“......Grid“devtools,我们看到这是一个4x2的网格,标题横跨前两行:

![Screenshot of the UI shown above, with grid lines overlaid. The lines are labeled 1 through 5 horizontally, for the 4 columns, and 1 through 3 vertically, for the 2 rows.](../../images/08_css_grid_17_02_screenshot_of_the_ui_shown_above_with_grid_lines_overlaid_the_lines_are_labeled.png)

为了成功 *without* 每个电网参与者都必须是 `.grid` 集装箱。 当然,如果我们检查一下 HTML,我们看到以下结构:

```html
<div class="grid">
  <header>
    <h1>…</h1>
    <p>…</p>
  </header>
  <img alt="…" src="/img/thumb-sneakers.jpg" />
  <img alt="…" src="/img/thumb-rocket.jpg" />
  <img alt="…" src="/img/thumb-fish.jpg" />
  <img alt="…" src="/img/thumb-guitar-pedals.jpg" />
  <img alt="…" src="/img/thumb-machine.jpg" />
  <img alt="…" src="/img/thumb-particles.jpg" />
</div>
```

从语义上讲,这感觉有点 *funky* 对我来说。 我觉得这些影像应该归为列表, *collection* 组合块。 使用屏幕阅读器等辅助技术,

不幸的是,加上这个额外的标记会把扳手扔进电网:

```html
<div class="grid">
  <header>
    <h1>My Portfolio</h1>
    <p>
      A small selection of the works created using Blender. No robots or AI involved.
    </p>
    <p>
      In a real artist portfolio, there would be more text here.
    </p>
  </header>
  
  <!-- 👇 The images are grouped in an unordered list (<ul>): -->
  <ul>
    <li><img alt="…" src="/img/thumb-sneakers.jpg" /></li>
    <li><img alt="…" src="/img/thumb-rocket.jpg" /></li>
    <li><img alt="…" src="/img/thumb-fish.jpg" /></li>
    <li><img alt="…" src="/img/thumb-guitar-pedals.jpg" /></li>
    <li><img alt="…" src="/img/thumb-machine.jpg" /></li>
    <li><img alt="…" src="/img/thumb-particles.jpg" /></li>
  </ul>
</div>
```

而不是让每个图像占据自己的网格,而是挤出 *the entire list of images* 进入第二列中的单单元格,最后两列完全空出。

CSS 子网格允许我们通过此扩展父网格 `<ul>` 标记,这样每个列表项(包含一个图像)就可以参与网格布局。 情况如下:

```html
<style>
  .grid {
    display: grid;
    grid-template-columns: 35% 1fr 1fr 1fr;
  }
  .grid header {
    grid-row: 1 / 3;
  }
  /* 👇 The new styles: */
  .grid ul {
    grid-row: span 2;
    grid-column: span 3;
    display: grid;
    grid-template-rows: subgrid;
    grid-template-columns: subgrid;
  }
</style>

<div class="grid">
  <header>
    <h1>My Portfolio</h1>
    <p>
      A small selection of the works created using Blender. No robots or AI involved.
    </p>
    <p>
      In a real artist portfolio, there would be more text here.
    </p>
  </header>
  
  <ul>
    <li><img alt="…" src="/img/thumb-sneakers.jpg" /></li>
    <li><img alt="…" src="/img/thumb-rocket.jpg" /></li>
    <li><img alt="…" src="/img/thumb-fish.jpg" /></li>
    <li><img alt="…" src="/img/thumb-guitar-pedals.jpg" /></li>
    <li><img alt="…" src="/img/thumb-machine.jpg" /></li>
    <li><img alt="…" src="/img/thumb-particles.jpg" /></li>
  </ul>
</div>
```

因此让我们整理一下。

1. 使用
  
  网格栏
  
  和
  
  网格显示
  
  ,我们指定
  
  <ul>
  
  横跨三栏两行。 这就是我们如何具体
  
  哪个部分
  
  我们想要共享的网格
  
  <ul>
  
  其后裔.
2. 接下来,我们申请
  
  显示:网格
  
  页:1
  
  <ul>
  
  ,创建新的儿童网络。
3. 最后,我们通过行/列的定义
  
  网格模板数
  
  和
  
  网格模板栏
  
  编辑
  
  子网格
  
  关键词是将两个网格联系起来的魔法的关键位,允许每个
  
  <li>
  
  在母网格中占据自己的单元格。

> 常见的误解
>
> 可能有点奇怪,我们需要设置 `display: grid` 关于儿童的 `<ul>`我们并不试图建立一个全新的网格, *extend* 现有的网格,对不对?
>
> 嗯,有点。 技术上,我们 *are* 使用子网格时创建新网格, 但是该网格将继承 *template* 从母网格。 只有一个网格 *structure*,但它可以被多个网格共享.
>
> *Why did they set it up this way?* 我想当我们记得 CSS 是不同布局模式的集合。 当我们申请时 `display: grid` 我们选择加入 Grid 用于该元素的孩子的布局。 没有这个声明,孩子们就会使用普通的ol. 他们不会知道网格模板。
>
> 事实上,它是一个好事,子网 创建自己的网格。 这意味着,例如,我们可以应用不同的 `gap` 至子网格,如果我们想要在子网格内的行/列之间多多少少的空间.

当我第一次得知子网时,这就是我所想象的情景:巢穴的情况 HTML 诸如 `<ul>` + `<li>` 或 `<figure>` + `<figcaption>` 阻止我们将实际的UI元素分配到网格中。 CSS 子网格 *is* 越狱越好,

**That said, it's not like we haven’t had other ways to solve these kinds of problems.** 而不是分享一个 CSS 网格模板带有子网格,我们可以结合 Flexbox 以嵌入网格排列 :

```html
<style>
  /* Instead of CSS Grid, the parent uses Flexbox */
  .wrapper {
    display: flex;
    
    /* The first child uses 35% of the available size: */
    header {
      flex-basis: 35%;
    }
    
    /*
      The <ul> fills the rest of the Flex row,
      and creates a 3-column grid for its children:
    */
    .grid {
      flex: 1;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
    }
  }
</style>

<div class="wrapper">
  <header>
    <h1>My Portfolio</h1>
    <p>
      A small selection of the works created using Blender. No robots or AI involved.
    </p>
    <p>
      In a real artist portfolio, there would be more text here.
    </p>
  </header>
  
  <ul class="grid">
    <img src="/img/thumb-sneakers.jpg" />
    <img src="/img/thumb-rocket.jpg" />
    <img src="/img/thumb-fish.jpg" />
    <img src="/img/thumb-guitar-pedals.jpg" />
    <img src="/img/thumb-machine.jpg" />
    <img src="/img/thumb-particles.jpg" />
  </ul>
</div>
```

我们不但没有试图将所有东西都安装到一个单一的网格结构上,而且我们往往能够用嵌入式组合来创造相同的布局。 Flexbox/Grid老实说,我想我更喜欢这样 这对我来说更简单。

**But like I said earlier, this isn’t the most exciting use case for subgrid.** 现在我们已经涵盖了基本的语法,我们可以探索一些更有趣的可能性。
