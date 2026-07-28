# 心理模式

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/02-mental-model

让我们从我用来理解的精神模型开始 CSS Grid.

内 CSS Grid,我们的元素内容框被切成行和列。 行/列不必大小相同,但必须一致. 如果列宽为250px,则该列中的每个单元格将共享该宽度。

![A symmetrical grid with 2 columns and 3 rows](../../images/08_css_grid_02_01_a_symmetrical_grid_with_2_columns_and_3_rows.png)

![](../../images/08_css_grid_02_02_mark_good.svg)

有效 Grid

![An asymmetrical grid with 3 rows](../../images/08_css_grid_02_03_an_asymmetrical_grid_with_3_rows.png)

![](../../images/08_css_grid_02_04_mark_good.svg)

有效 Grid

![An asymmetrical grid with 3 rows](../../images/08_css_grid_02_05_an_asymmetrical_grid_with_3_rows.png)

![](../../images/08_css_grid_02_06_mark_bad.svg)

无效 Grid

CSS Grid 不支持 Zig-zag 这样的列。 同一列中的每个单元格都需要相同的宽度. 对行也是这样:同行的每个单元格都需要有相同的高度.

我们也不能过早结束一排或一列; 如果我们的网格有2列和3列,每个网格将有3格. **This sort of thing is illegal:**

![The “holy grail” layout](../../images/08_css_grid_02_07_the_holy_grail_layout.png)

每行需要相同的列数(反之亦然). 我们不能有一个网格,第一排有1柱,第二排有2柱.

但等一下:这怎么可能是非法的? 许多常见的网格布局需要做这种事情. 流行的"圣杯"布局有柱子,不延伸至网格的上下方:

![](../../images/08_css_grid_02_08_holy_grail.png)

为了解决这个明显的矛盾 我们需要更深入地探索 CSS Grid 工作时

## 行/列为无形标记

物理世界中每一个有形物体都可以细分为原子的复杂组合. 塑料瓶水可能由氢,氧,碳,硫组成.

同样,在网络上,每个布局都可以被细分成一个复杂的组合,包括diivs,跨度,段,头,按钮等.

网由箱内盒组成. 如果我们在每件事情上都加上一个红色的轮廓 DOM 页面上的节点,我们期望看到该页面结构的充分体现.

例如,说我们有一个 HTML 表格显示:

```html
<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Email</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Axel Duproprio</td>
      <td>axel@gmail.com</td>
    </tr>
    <tr>
      <td>Beatrice Bouchard</td>
      <td>beatrice@gmail.com</td>
    </tr>
  </tbody>
</table>
```

我们没有谈太多关于表格 在这个课程, 但这里它是如何打破的:

- 每个
  
  双
  
  元素创建新行
- 每个
  
  编号
  
  /
  
  页:1
  
  元素创建新单元格
- 所有这些
  
  编号
  
  /
  
  页:1
  
  元素将整齐地组合成列

我们可以增加一个大纲 HTML 元素,并清楚地看到结构:

```html
<style>
  * {
    outline: 1px solid red;
  }
</style>

<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Email</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Axel Duproprio</td>
      <td>axel@gmail.com</td>
    </tr>
    <tr>
      <td>Beatrice Bouchard</td>
      <td>beatrice@gmail.com</td>
    </tr>
  </tbody>
</table>
```

CSS Grid 根本不同,因为结构发生 *exclusively* 输入 CSS没有 DOM 表示行或列的节点 CSS Grid相反,行和列是无形的标记,我们的工具 HTML 元素可以用来定位自己。

**Rows and columns are like the lines painted on the ground in parking lots.** 驾驶员可以使用这些线路来对齐车辆,但实际上它们只是象征. 由司机决定如何使用.

这非常抽象,所以让我们具体地说. 这就是我们如何设置 CSS Grid 重建“圣杯”布局:

![The “holy grail” layout](../../images/08_css_grid_02_09_the_holy_grail_layout.png)

看起来 *almost* 与我们先前看到的“非法”网格结构相同,但有一个重大差别——第一栏从上到下一直延伸:

![Close-up shot of the last image, with the annotation “column cuts through behind element”](../../images/08_css_grid_02_10_close_up_shot_of_the_last_image_with_the_annotation_column_cuts_through_behind_e.png)

"泊车批"类比在多个方面有效:

- 就像一个混乱邪恶的司机,他把车停在侧面,占据3个停车位,而不是1个, 元素可以选择跨越多个牢房
- 一个 HTML 元素可以轻轻地装在其指定的电池中(就像一辆几乎无法装在现场的卡车),或者只装在其中的一小部分(像一个超宽点的迷你库珀)
- 牢房可以完全空荡荡的! 一个50个停车位的停车场可能只有一辆车, 在一个看似随意的地方
- 单网格细胞可以包含多个孩子,比如停在同一地点的3辆摩托车.
  
  *

事情会让 CSS Grid 如此强大的是电网结构可以 *selectively ignored*各种凉爽的布局 都由这个独特的怪胎决定, 我们将在这个模块中探索。

> 内置网格
>
> 在目前我们所看到的例子中,电网的含量空间100%由行和列占据. 从技术上讲,这不是一个要求 CSS Grid.
>
> 假设我们创建一个网格,每个100px宽的4个柱子. 如果容器大于400px,我们最终会有一些"死空间":
>
> ![A grid with extra space on the right](../../images/08_css_grid_02_11_a_grid_with_extra_space_on_the_right.png)
>
> 实际上,我们很少想利用这一特点。 如果我们的电网覆盖了整个区域 通常会更简单 我在这里提到它只是为了给你一个准确的心理模型, *not* 建议您用这种方式构建网格。
