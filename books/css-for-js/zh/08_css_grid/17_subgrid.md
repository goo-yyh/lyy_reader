# Subgrid

普通嵌套网格会创建独立轨道。`subgrid` 则让嵌套网格复用它在父网格中所跨越的那部分轨道。

它解决的是一个明确问题：更深层的后代无需复制轨道尺寸，也能与同一组行或列对齐。

## 作品集布局

![A portfolio with an introduction and six artworks](../../images/08_css_grid_17_01_mockup_of_a_portfolio_ui_on_the_left_there_s_a_gray_box_with_a_heading_and_some.png)

外层布局有四列两行。介绍区占据第一列并跨越两行；画廊包装器占据其余六个单元格。

![The portfolio with parent grid lines overlaid](../../images/08_css_grid_17_02_screenshot_of_the_ui_shown_above_with_grid_lines_overlaid_the_lines_are_labeled.png)

```html
<section class="portfolio">
  <header class="intro">
    <h1>Selected work</h1>
    <p>Six studies in color, texture, and form.</p>
  </header>

  <div class="gallery">
    <img src="work-1.jpg" alt="Red geometric study" />
    <img src="work-2.jpg" alt="Blue paper sculpture" />
    <img src="work-3.jpg" alt="Yellow ceramic vessel" />
    <img src="work-4.jpg" alt="Green textile pattern" />
    <img src="work-5.jpg" alt="Black and white photograph" />
    <img src="work-6.jpg" alt="Orange glass object" />
  </div>
</section>
```

```css
.portfolio {
  display: grid;
  grid-template-columns: minmax(14rem, 1fr) repeat(3, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(10rem, 1fr));
  gap: 1rem;
}

.intro {
  grid-row: 1 / -1;
  padding: 2rem;
  background: #e7e7e7;
}

.gallery {
  grid-column: 2 / -1;
  grid-row: 1 / -1;

  display: grid;
  grid-template-columns: subgrid;
  grid-template-rows: subgrid;
}

.gallery img {
  display: block;
  width: 100%;
  height: 100%;
  min-width: 0;
  object-fit: cover;
}
```

三步构成了这个布局：

1. `.gallery` 被放在父网格的三列、两行上。
2. 它自己也成为网格容器。
3. `subgrid` 让它的列轨道和行轨道对应到自身覆盖的父轨道。

在 `.gallery` 内部，编号 1 表示它继承到的第一条线；即使这条线在父网格中其实是编号 2。

## 分轴使用 subgrid

Subgrid 是按轴设置的。卡片经常共享父网格行，同时保留独立列：

```css
.card-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: auto auto 1fr auto;
  gap: 1rem;
}

.card {
  grid-row: span 4;
  display: grid;
  grid-template-rows: subgrid;
  row-gap: 1rem;
}
```

卡片共享四条行轨道；由于没有修改 `grid-template-columns`，每张卡片的行内布局仍然独立。

## 内容仍参与尺寸计算

Subgrid 并不是复制一份冻结的轨道宽度。它的项目会参与对应父轨道的内在尺寸计算。

如果某个 subgrid 内的标题需要更宽的内容列，它可以影响这条共享的父网格列。这正是兄弟卡片能够根据彼此内容做出反应的原因。

在采用 subgrid 的轴上，subgrid 自身在轨道尺寸计算时像是空的；相关尺寸贡献来自它的后代。

## 间距

Subgrid 在继承轴上的初始 `normal` 间距与父网格间距一致，也可以覆盖：

```css
.gallery {
  column-gap: 0.25rem;
  row-gap: 2rem;
}
```

修改 subgrid 间距不会创建新轨道。规范会围绕共享的父沟槽调整后代贡献，使网格线仍然对齐。如果设计不要求差异，沿用父级间距最容易推理。

## 网格线名称会传入

落在 subgrid 跨越范围内的父网格线名称可以在内部使用，subgrid 也能增加本地名称：

```css
.outer {
  grid-template-columns:
    [content-start] 1fr
    [media-start] 2fr
    [content-end];
}

.inner {
  grid-column: content-start / content-end;
  display: grid;
  grid-template-columns: subgrid [details-start];
}
```

数字索引是局部的；继承的网格线名称可以保留结构含义。当多个嵌套层级需要对齐时，应优先使用名称。

## 响应式回退为独立网格

```css
@media (width < 48rem) {
  .portfolio {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
  }

  .intro,
  .gallery {
    grid-column: auto;
    grid-row: auto;
  }

  .gallery {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: auto;
  }
}
```

窄屏下，父网格不再提供六个有用单元格，因此画廊会刻意切换回独立的两列网格。

## 何时适合使用 subgrid

以下情况适合使用：

- 位于不同组件中的后代必须共享轨道边界；
- 一个嵌套组件的内容应该影响共享内在轨道；
- 复制父网格列定义会产生漂移，或无法响应式变化。

不要仅仅因为网格发生嵌套就使用它。如果轨道不需要对齐，独立嵌套网格更简单。
