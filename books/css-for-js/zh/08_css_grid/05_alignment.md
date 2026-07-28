# 对齐

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/06-alignment

在调整时 Flexbox我们可以控制主轴上的分布 `justify-content`,并沿次轴 `align-items`.

事情是这样的 *kinda* 类似 CSS Grid我们使用一些相同的属性, 但它们并不完全一样的工作方式。

## 对齐列

我们首先研究如何调整列。 为此,我们使用 `justify-content`:

默认行为在 CSS Grid 是要拉长柱子以占用所有可用的空间。 `justify-content: center` 反对这种行为。

为了把我们的柱子放在网格内,它必须找出这个柱子应该有多宽. 这不是小任务! 它必须查看每行的内容,并找出哪个孩子最宽.

我们可以看到这个结果 的支架:

![The grid above, visualized in the devtools](../../images/08_css_grid_05_01_the_grid_above_visualized_in_the_devtools.png)

![The grid above, visualized in the devtools](../../images/08_css_grid_05_02_the_grid_above_visualized_in_the_devtools.png)

在第一个图像中,我们看到我们的列宽是123.72px. 在第二个图像中,我们检查最后一个孩子,并看到它也有123.72px的宽度.

因为第三个孩子拥有最宽的自然宽度,所以整个柱子缩小以适应这个宽度,宽度用于其他元素(否则会更短).

我们可以通过给列一个明显的宽度来跳过整个过程:

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns: 200px;
    justify-content: center;
  }
</style>

<div class="wrapper">
  <header>Hello World</header>
  <section>Stuff here</section>
  <footer>Copyright notice</footer>
</div>
```

况乎. `center`我们也有 `start` 和 `end`。这类似于 `flex-start` 和 `flex-end`但既然我们不在 Flexbox,我们可以省略 `flex-` 前缀。

我们还有"分布式"的选项,我们在 Flexbox 模块 : `space-between`, `space-around`,以及 `space-evenly`。当我们的网格有多个栏时,它们更有意义:

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns: 120px 120px;
    justify-content: space-evenly;
  }
</style>

<div class="wrapper">
  <div>Hello</div>
  <div>Bonjour</div>
  <div>Zdravstvuyte</div>
  <div>こんにちは</div>
</div>
```

这么说 `justify-content` 允许我们改变我们的专栏的分配方式。 但还有另一个地方我们需要熟悉: `justify-items`.

用这个例子到处打听 看看能不能理解它在做什么:

```html
<style>
  .wrapper {
    display: grid;
    justify-items: center;
  }
</style>

<div class="wrapper">
  <header>Hello World</header>
  <section>Stuff here</section>
  <footer>Copyright notice</footer>
</div>
```

乍一看,这个 *seems* 违反我们的核心原则之一:柱子不应该改变它们跨不同行的宽度! 柱应是一个一致的宽度,对于整个网格长度.

在仔细检查之后,我们发现一些有趣的事情:

![The grid above, visualized in the devtools](../../images/08_css_grid_05_03_the_grid_above_visualized_in_the_devtools.png)

柱子实际上是全宽的! 不过 *items within the column* 已经缩小并居中。

通常,网格子会伸展到其柱子的整个宽度. 如果我们在100px宽的列中放置一个元素,我们就会得到100px宽的元素.

但这只是默认, 它不是设置在石头上。 `justify-items` 改变这种行为,使儿童元素在细胞内移动。

换言之:

- 参数内容
  
  适用于网格结构,更改列。
- 参数项目
  
  适用于儿童元素,但不影响网格的形状。

> 内容和项目的不同值
>
> 用于 `justify-items` 与 `justify-content`: 我们有 `center`, `start`,以及 `end`但我们没有"空间"的变体 `space-between`.
>
> 考虑一下,你能想出原因吗? `space-between` 这不合理 `justify-items`?
>

>
> `space-between` (及其表弟, `space-around` 和 `space-evenly`在一个容器中分发多种物品。 当我们在多栏布局中谈论柱子的时候,这是有道理的,但当我们谈论一个网格小孩的时候,它就不那么合理了. *within* a 栏。
>
> 虽然在技术上可以指定多个元素来占据一个单元格,但一般来说,我们每个单元格只有1个元素。 当我们只有1个时,在单元格中的元素之间增加空间意味着什么?
>
> `space-between` 和表亲们只有在我们试图分配 多个东西在一个共享的空间。 `justify-items` 仅涉及单项,在自己的单元格内。
>
> 这跟为什么差不多 `align-items` 输入 Flexbox 没有这些选择。

## 对齐行

内 CSS Grid, `align-content` 我们如何调整网格中的行:

下面是一个可视化 显示这里发生了什么:

Grid 儿童![](../../images/08_css_grid_05_04_stem.png)Grid 结构![](../../images/08_css_grid_05_05_stem.png)

因为 `align-content` 设置为 `space-between`,电网将各行移到尽可能相距较远的地方,就像磁铁互相击退一样. 因为我们没有给排一个清晰的高度, 它们的内在尺寸,26px。

注意,这只是因为 我们给我们的网格固定高度 `300px`没有这个声明, `align-content` 没有效果: 排成一排就像沙丁鱼! 我们需要在电网里腾出一些空间, 否则,这些选项之间真的没有区别。

怎么样 `align-items`您猜到了: 它控制了元素的垂直位置 *within* 线条 :

```html
<style>
  .wrapper {
    display: grid;
    height: 300px;
    align-items: center;
    border: 2px solid pink;
  }
</style>

<div class="wrapper">
  <header>Hello World</header>
  <section>Stuff here</section>
  <footer>Copyright notice</footer>
</div>
```

Grid 儿童![](../../images/08_css_grid_05_06_stem.png)Grid 结构![](../../images/08_css_grid_05_07_stem.png)

与 `align-items`,我们控制每个单元格中单个元素的位置。

## 自我调整

内 Flexbox, `align-items` 用于控制所有元素的横轴位置。 但我们也有 `align-self`,允许特定儿童推翻:

```html
<style>
  .wrapper {
    display: flex;
    align-items: center;
  }
  
  /*
    The last child should sit at the top
    of the row, instead of the center
  */
  .box:last-of-type {
    align-self: flex-start;
  }
</style>

<div class="wrapper">
  <div class="box"></div>
  <div class="box"></div>
  <div class="box"></div>
  <div class="box"></div>
</div>
```

内 CSS Grid, `align-self` 几乎一样的工作方式。 我们把它应用于特定的网格儿童, 它改变他们在网格细胞中的垂直位置。

我们也有 `justify-self`,修改特定元素的 *horizontal* 位置,在网格单元格中:

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr 1fr;
    align-items: center;
    justify-items: center;
  }
  
  /*
    The last child should move to the
    bottom-right corner of its cell,
    instead of the center.
  */
  .box:last-of-type {
    align-self: end;
    justify-self: end;
  }
</style>

<div class="wrapper">
  <div class="box"></div>
  <div class="box"></div>
  <div class="box"></div>
  <div class="box"></div>
</div>
```

这是如何构建的:

Grid 儿童![](../../images/08_css_grid_05_08_stem.png)Grid 结构![](../../images/08_css_grid_05_09_stem.png)

## 何时使用项目对内容

迄今为止,我们一直在理论领域花费时间,学习算法的规则.

让我们来谈谈这些不同的工具何时有用。

> 视频跳过 。

录像上的游乐场:

```html
<style>
.wrapper {
  display: grid;
  grid-template-columns: 250px 250px;
  justify-content: center;
  align-items: start;
  gap: 16px;
}
</style>

<div class="wrapper">
  <article class="card">
    <h2>This card has a heading</h2>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce finibus lorem ac risus tincidunt vulputate. Aenean aliquet ultricies mauris sed interdum. Vestibulum faucibus condimentum porta.</p>
  </article>
  <article class="card">
    <h2>This one does too!</h2>
    <p>Curabitur vel tempus odio. Nunc et aliquet lectus, a ultrices metus. Nam scelerisque porta metus, vitae ultricies nisi mollis nec.</p>
  </article>
  <article class="card">
    <h2>So does this one</h2>
    <p>Integer at venenatis nunc. Sed in dui viverra, facilisis metus sed, varius risus. Interdum et malesuada fames ac ante ipsum primis in faucibus. Vivamus elementum tempor enim non maximus. Sed tellus ipsum, sollicitudin sit amet aliquam quis, semper sit amet eros.</p>
  </article>
  <article class="card">
    <h2>Yep, another heading in this one</h2>
    <p>Sed accumsan sed orci vel tristique. Aliquam erat volutpat. Vivamus id eros eleifend, mattis velit non, feugiat leo. Maecenas rutrum felis erat, in malesuada felis placerat ut.</p>
  </article>
</div>
```
