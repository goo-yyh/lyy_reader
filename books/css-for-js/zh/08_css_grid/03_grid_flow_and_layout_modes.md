# Grid 流程和布局模式

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/04-grid-flow

好吧,让我们创建一些网格!

喜欢 Flexbox,我们可以启动 Grid 使用该模式的布局模式 `display` 属性 :

```css
.wrapper {
  display: grid;
}
```

当我们把一些东西丢进这个元素时会发生什么:

这被称为 *implicit grid*我们还没有告诉引擎什么是行和列, 所以它有它自己的网格, 根据儿童的数量。

默认情况下,它为每个元素新建1行. 因为我们的网格父母有3个孩子, 我们最后会有一个1x3网格:

Grid 儿童![](../../images/08_css_grid_03_01_stem.png)Grid 结构![](../../images/08_css_grid_03_02_stem.png)

*Heads up!* 这是互动部件之一。 或专注看变.

隐形网格想要填充可用的空间 。 注意元素像流中块级元素一样横跨水平空间.

如果我们给我们的网格固定高度, 我们注意到同样的行为与行:

```html
<style>
  .wrapper {
    display: grid;
    height: 300px;
  }
</style>

<div class="wrapper">
  <header>Hello World</header>
  <section>Stuff here</section>
  <footer>Copyright notice</footer>
</div>
```

因为我们的网格是300px高, 每一行最终是100px高。 我们网格中的每个元素默认跨越其单元格的整个宽度和高度.

Grid 儿童![](../../images/08_css_grid_03_03_stem.png)Grid 结构![](../../images/08_css_grid_03_04_stem.png)

## 检查网格

> 视频跳过 。

在这段视频中,我们看到如何使用 CSS Grid 网格结构可视化的devtools. 当我们的电网孩子不完全适应电网结构时,这一点尤其重要:

Grid 儿童![](../../images/08_css_grid_03_05_stem.png)Grid 结构![](../../images/08_css_grid_03_06_stem.png)

**Update:** 在视频中,我提到Chrome的 Grid 探长与这个平台上的 Iframe 挣扎, 你可以通过刷新页面来修复它。 也可以通过关闭和重新打开devtools来修复它! 还是很烦人,但麻烦少了。

## Grid 自动流动

目前为止,我们看到的所有网格都是1××n,其中n是孩子的数量. 我们最后只有一列和一列

如果我们想要横向而不是纵向地分配元素呢?

我们可以改变隐性网格的流向 `grid-auto-flow` 属性 :

1

2

3

4

网格自动流量

行( 默认)

栏

乍一看,感觉有点像 `flex-direction`但有关键区别

真正独特的东西 Flexbox 这是双向的。 通过翻转 `flex-direction` 从 `row` 改为: `column`我们正在改变哪个轴是主轴,哪个轴是交叉轴。

内 CSS Grid,不存在"主轴"或"横轴". 这一概念并不存在.

相反, CSS Grid 有行和列。 排行始终按照"块"轴线排列. 在英语和其他水平语言中,这是垂直轴. 排行总是堆在一起 列总是按照"内在"轴线(视距)排列.

CSS Grid 在这方面,这就像流程布局。 行沿"块"轴分布,与"流"中的块级元素一样.

当我们改变 `grid-auto-flow` 从 `row` 改为: `column`,我们并没有从根本上改变我们网格的方向;除了我们的网格会有多个列而不是多个行之外,一切都保持不变.
