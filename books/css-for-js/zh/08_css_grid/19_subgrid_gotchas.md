# 发现的子网

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/18.02-subgrid-gotchas

也曾有几件事让我措手不及。 让我们看看,

## 保留子网格空间

共享 *columns* 与子网往往 相当直观, 但事情得到有点怪异 当分享 *rows*.

为了帮助我解释,让我们看看另一个例子。 假设我们的设计团队希望我们建造以下的定价UI,以显示包含在不同价格等级的特征:

![two cards side-by-side, listing the features included with two different packages. The text for each feature is sometimes long enough that it wraps onto a second line, but the two lists stay perfectly aligned, so that the first line of each feature is sitting on the same baseline as the equivalent feature in the opposite card](../../images/08_css_grid_19_01_two_cards_side_by_side_listing_the_features_included_with_two_different_packages.png)

这个 *seems* 像一个相当直接的任务, 但魔鬼在细节。 如果我们使用一个典型的 Grid 或 Flexbox 我们的策略是,

![two cards side-by-side, listing the features included with two different packages. The text for each feature is sometimes long enough that it wraps onto a second line, but the two lists stay perfectly aligned, so that the first line of each feature is sitting on the same baseline as the equivalent feature in the opposite card](../../images/08_css_grid_19_02_two_cards_side_by_side_listing_the_features_included_with_two_different_packages.png)

这也许 *look* 但注意到这些功能如何不排队。 在原版的模拟中,每个功能的第一行完全与反面卡中的相同功能一致!

历史上,实现这种目标的唯一方法就是 CSS 已使用表格布局( 使用 `<table>` 标记,或 `display: table`). 因为我们需要每张卡片成为自己的专栏,

**Subgrid to the rescue!** 至少理论上,我们应该能够让两张牌 共享一个网格,像这样:

![The mockup from earlier but with the Grid devtools overlay, showing that each feature is perfectly aligned in a row across both cards](../../images/08_css_grid_19_03_the_mockup_from_earlier_but_with_the_grid_devtools_overlay_showing_that_each_fea.png)

可惜, 请检查date=中的日期值 (帮助)

```html
<style>
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;

    .card, .card ul {
      display: grid;
      grid-template-rows: subgrid;
    }
  }
</style>

<div class="grid">
  <div class="card">
    <h2>Pro Package</h2>
    <ul>
      <li>Up to 4 team accounts.</li>
      <li>Basic workflows.</li>
      <li>Connect with Slack™.</li>
      <li>Up to 3 knowledge bases, with 100gb total storage.</li>
      <li>Limited AI assistant (depending on region and language).</li>
    </ul>
  </div>
  <div class="card">
    <h2>Enterprise Package</h2>
    <ul>
      <li>Unlimited team accounts.</li>
      <li>Advanced, fully-customizeable workflows.</li>
      <li>Connect with Slack™, Microsoft Teams™, Discord™, and 5 other popular integrations.</li>
      <li>Unlimited knowledge bases.</li>
      <li>Unlimited robots. 🤖</li>
    </ul>
  </div>
</div>
```

所有文字都在同一地点发音了! 如果我们用 Grid 我们发现我们终于有了2×1的网格。 每张卡片中的所有内容都被搅成一行。

通常,与 CSS Grid,我们不需要明确定义任何行。 我通常定义数字 *columns*,并信任网格算法,根据需要添加新行,使每个孩子获得自己的网格单元格。

使用子网格,我们需要改变我们的方法,因为默认情况下,我们的儿童网格将只跨越一个网格列/行. 如果我们要它占据 *multiple* 排,我们需要明确保留它们。

写道:

```html
<style>
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;

    .card {
      /* Instruct the .card to span across 6 rows: */
      grid-row: span 6;
      display: grid;
      grid-template-rows: subgrid;
    }
    .card ul {
      /* Instruct the list within to span across 5 rows: */
      grid-row: span 5;
      display: grid;
      grid-template-rows: subgrid;
    }
  }
</style>

<div class="grid">
  <div class="card">
    <h2>Pro Package</h2>
    <ul>
      <li>Up to 4 team accounts.</li>
      <li>Basic workflows.</li>
      <li>Connect with Slack™.</li>
      <li>Up to 3 knowledge bases, with 100gb total storage.</li>
      <li>Limited AI assistant (depending on region and language).</li>
    </ul>
  </div>
  <div class="card">
    <h2>Enterprise Package</h2>
    <ul>
      <li>Unlimited team accounts.</li>
      <li>Advanced, fully-customizeable workflows.</li>
      <li>Connect with Slack™, Microsoft Teams™, Discord™, and 5 other popular integrations.</li>
      <li>Unlimited knowledge bases.</li>
      <li>Unlimited robots. 🤖</li>
    </ul>
  </div>
</div>
```

更复杂的是,我们正在扩大电网 *two* 层 :

- 首先,我们把它扩大到
  
  <div class="card">
  
  ,其中包含
  
  <h2>
  
  (单位:千美元)
  
  <ul>
  
  .
- 接下来,我们把它推广到那个孩子
  
  <ul>
  
  ,使各个列表项目各有各自的行。

本案共有5个列表项,这意味着我们总共需要6行(标题1个,列表5个). 如果我们不“保留”所有这些行,那么浏览器就会把所有东西塞进一排,造成大混乱,就像我们在上面看到的。

**This is mind-bending stuff, but it becomes intuitive with a bit of practice.** 要记住的是,子网格默认只能占用一个网格细胞. 为了将一组物品分散在多个网格行上,子网必须首先横跨该地区本身.

> 动态数据?
>
> 在上述例子中,我知道我需要多少行,因为内容是静止的。 但如果我们在使用 *dynamic* 数据,其实我们并不 *know* 我们需要多少行? 如果每个栏目都有 *different* 列数 ?
>
> 在这样的情况下,有一个黑客工作 我们可以使用:
>
> ```css
> .card,
> .card ul {
>   grid-row: span 99;
>   display: grid;
>   grid-template-rows: subgrid;
> }
> ```
>
> 我们可以选择一个大数字,比如99,一个 *definitely* 超过实际行数。 所有未使用的行将堆积在底部。
>
> 如此一来, 这相当无害; 就我所知, 拥有一连串空排并没有什么显著的性能成本,
>
> **The big downside to this approach is that we lose the ability to use the `gap` property.** `gap` 将增加各行之间的空间, 甚至是空的, 所以如果我们最后在网格底部有几十个空的行, *ton* 空闲空间。

> 为什么自动分配算法与子网不起作用?
>
> 你可能会想知道 *why* 我们需要我们的孩子 横跨多行。 我们为什么要写? `grid-row: span 6`? 算法不能根据子网内有多少孩子来计算吗?
>
> 一开始我也感到困惑,但实际上有合理的理由实行这种限制。
>
> 了解这里的情况, 当与典型合作时 CSS 网格,我们可以设置 两种方式之一:
>
> 1. 使用
>
>   网格模板数
>
>   父母(自上而下的方法)。
> 2. 离开
>
>   网格模板数
>
>   设置为默认值
>
>   自动
>
>   ,这样可以使网格结构动态地从儿童中衍生出来(一种自下而上的方法)。
>
> 在我们的“定价卡”例子中, *like* 使用自下而上的方法,根据子女人数计算网格行数,但当我们设定时 `grid-template-rows: subgrid`我们特别指示内部网格 *inherit the grid structure from the parent.*
>
> 内 CSS数据只能从一个方向发送, 要么设定在父母身上, 然后通过孩子传递, 我们不能把办法结合起来。 从概念上讲,这是我们遇到的问题 [percentage-based heights](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-height) 并带有 [container queries](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/18-container-queries#solving-an-impossible-problem)我们要求父母依赖孩子,而孩子则依赖父母。
>
> 特别感谢 [Max Duval](https://bsky.app/profile/mxdvl.com/post/3m6j5l5reec2u) 帮了我个忙!

## 网格编号

我们先把最凶狠的人赶走! 我承诺,

正如我们所见 [“Tracks and Lines” lesson](https://courses.joshwcomeau.com/css-for-js/07-css-grid/08-tracks-and-lines),我们可以分配我们的网格子 使用行号:

```css
.child {
  /* Sit in the 2nd row, from row line 2 to row line 3: */
  grid-row: 2;

  /* Span the entire width of the grid: */
  grid-column: 1 / -1;

}
```

当我们继承一部分网格时 `grid-template-rows: subgrid` 或 `grid-template-columns: subgrid`, **the line numbers get reset.**

以下是我所说的一个例子:

```html
<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(4, 1fr);

    .subgrid {
      grid-column: 2 / 5;
      grid-row: 2 / 5;
      display: grid;
      grid-template-columns: subgrid;
      grid-template-rows: subgrid;

      .child {
        grid-column: 2;
        grid-row: 2;
      }
    }
  }
</style>

<div class="grid">
  <div class="subgrid">
    <div class="child"></div>
  </div>
</div>
```

我们的黄 `.child` 分配给 `grid-column: 2` 和 `grid-row: 2`但是,它最终会坐在 *third* 网格的四行和列。

事实证明,虽然电网 *template* 带有子网格的继承, *line indexes* 别, 我们 `.subgrid` 网格继承了2至4的列/行,但在内部,它们被重新索引为1至3.

我们可以用"元素"检查员的网格支架来观察:

![Screenshot showing the devtools enabled on both the main grid and the subgrid. The main grid has each line labeled 1 through 5. The inner grid spans from lines 2 through 5, but internally they get relabeled as 1 through 4](../../images/08_css_grid_19_04_screenshot_showing_the_devtools_enabled_on_both_the_main_grid_and_the_subgrid_th.png)

在我脑海中,我一直认为线路编号是独一无二的ID, 所以我想如果子网格继承了网格模板, 这些ID也会一起来搭车。 但如果我们把这些行号想成 *indices* 而不是身份证, 这种行为更有意义。 在每个网格中,第一行有索引1,即使该行/栏是从母网格中继承的.

> 从子网进入网格区域?
>
> 正如我们所学到的 [“Grid Areas” lesson](https://courses.joshwcomeau.com/css-for-js/07-css-grid/07-grid-areas),我们也可以将我们的网格儿童分配到具体地区,使用 `grid-area` 属性。
>
> 这让我好奇的是:子网中的元素能否仍然访问由域名定义的命名区域? *parent* 电网?
>
> **Fortunately, the answer is yes.** 以下是一个简单的例子:
>
> ```html
> <style>
>   .grid {
>     display: grid;
>     grid-template-columns: repeat(4, 1fr);
>     grid-template-rows: repeat(4, 1fr);
>     grid-template-areas:
>       'a b c d'
>       'e f g h'
>       'i j k l'
>       'm n o p';
>
>     .subgrid {
>       grid-column: 2 / 5;
>       grid-row: 2 / 5;
>       display: grid;
>       grid-template-columns: subgrid;
>       grid-template-rows: subgrid;
>
>       .child {
>         grid-area: p;
>       }
>     }
>   }
> </style>
>
> <div class="grid">
>   <div class="subgrid">
>     <div class="child"></div>
>   </div>
> </div>
> ```

## 与流体网格不兼容

正如我们所学到的 [“Fluid Grids” lesson](https://courses.joshwcomeau.com/css-for-js/07-css-grid/09-fluid-grids),我们可以使用这个世界闻名的网格片段创建带有动态数列的网格:

```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
}
```

这里的想法是建立一个有尽可能多的列的网格,只要这些列至少是100px宽的. 这意味着随着容器的增长,将增加新的栏目:

```html
<style>
  .grid {
    display: grid;
    grid-template-columns:
      repeat(
        auto-fill,
        minmax(100px, 1fr)
      );
  }
</style>

<div class="grid">
  <div class="child">A</div>
  <div class="child">B</div>
  <div class="child">C</div>
  <div class="child">D</div>
  <div class="child">E</div>
  <div class="child">F</div>
</div>
```

但不幸的是, 这与子网引入的一些新的UI可能性并不完全一致。 例如,我们早些时候探索的“组合卡”网格要求我们列出栏的具体数目。 我们不能使用 `auto-fill` 或 `auto-fit`.
