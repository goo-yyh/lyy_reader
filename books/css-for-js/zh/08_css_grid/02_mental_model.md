# 心智模型

网格是由容器建立的一套坐标系。它在正常流中的直接子元素会成为网格项目，并被放进这套系统。

![A symmetrical grid with two columns and three rows](../../images/08_css_grid_02_01_a_symmetrical_grid_with_2_columns_and_3_rows.png)

## 基础术语

下面这些词描述的是同一结构的不同部分：

- **网格线（grid line）：** 边界。三列会产生四条列线。
- **轨道（track）：** 两条相邻网格线之间的空间，也就是一行或一列。
- **单元格（cell）：** 一条行轨道与一条列轨道的交叉区域。
- **区域（area）：** 一个或多个相邻单元格组成的矩形。
- **间距（gap）：** 插入轨道之间的空间；它不是额外轨道。
- **网格项目（grid item）：** 网格容器中处于正常流的直接子元素。

轨道不必对称：

![An asymmetrical grid with three rows](../../images/08_css_grid_02_03_an_asymmetrical_grid_with_3_rows.png)

一种好用的理解方式是“先有线，再放盒子”：我们先定义不可见的边界，再让元素选择自己占据哪些边界之间的区域。

## 显式网格与隐式网格

由 `grid-template-columns`、`grid-template-rows` 或 `grid-template-areas` 指定的轨道构成**显式网格**。如果放置元素时需要更多空间，Grid 会创建**隐式轨道**。

```html
<div class="grid">
  <div>A</div>
  <div>B</div>
  <div>C</div>
</div>

<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-auto-rows: 4rem;
    gap: 0.75rem;
  }
</style>
```

两列是显式轨道。我们没有声明行，因此自动放置会创建两条隐式行，并由 `grid-auto-rows` 设置每行高度。

隐式轨道不是错误，而是 Grid 的正式组成部分。区分二者很重要，因为：

- 负数网格线编号从显式网格的边缘开始计算；
- `grid-auto-rows` 与 `grid-auto-columns` 负责隐式轨道尺寸；
- 一次意外的远距离定位可能悄悄创建额外轨道。

## 项目占据的是区域，不是“插槽”

![The holy-grail page layout](../../images/08_css_grid_02_07_the_holy_grail_layout.png)

一个项目可以跨越多个单元格：

```html
<div class="page">
  <header>Header</header>
  <nav>Navigation</nav>
  <main>Main content</main>
  <aside>Aside</aside>
  <footer>Footer</footer>
</div>

<style>
  .page {
    display: grid;
    grid-template-columns: 12rem minmax(0, 1fr) 14rem;
    grid-template-rows: auto 1fr auto;
    min-height: 100dvh;
  }

  header,
  footer {
    grid-column: 1 / -1;
  }
</style>
```

页头和页脚跨过了所有显式列。网格线仍会从这些项目背后继续延伸；元素不会切断或擦除轨道。

![Grid lines continue through spanning items](../../images/08_css_grid_02_10_close_up_shot_of_the_last_image_with_the_annotation_column_cuts_through_behind_e.png)

如果分配的区域相交，项目还可以重叠。此时绘制顺序遵循网格的绘制规则，也可以用 `z-index` 控制。

## 网格与网格容器不一定同样大

固定尺寸或由内容决定尺寸的轨道，可能只占用容器的一部分空间。`justify-content` 与 `align-content` 负责在剩余空间中放置整组轨道。

![A grid with unused inline space](../../images/08_css_grid_02_11_a_grid_with_extra_space_on_the_right.png)

相对地，`justify-items` 与 `align-items` 负责把每个项目放在各自的网格区域里。把这两个层级分清，可以避免许多对齐错误。

## 只有直接子元素参与当前网格

```html
<div class="grid">
  <section class="card">
    <h2>Title</h2>
    <p>Copy</p>
  </section>
</div>
```

`.card` 是网格项目，但它内部的 `h2` 和 `p` 不属于 `.grid`；它们服从 `.card` 自己的布局模式。如果更深层的后代需要共享父网格轨道，中间项目必须自己也成为网格，并在适合时使用 `subgrid`。

## 可靠的调试顺序

当网格结果出乎预期时，依次询问：

1. 哪个元素建立了网格？
2. 哪些子元素是真正的网格项目？
3. 哪些轨道是显式的，哪些是隐式的？
4. 每个项目的起止网格线是什么？
5. 多余空间位于项目内部、轨道内部，还是容器内部？

浏览器的网格叠加层可以让这些隐形边界可见，而上面的术语能帮助我们正确理解叠加层。
