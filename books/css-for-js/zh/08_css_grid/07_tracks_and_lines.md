# 轨道与网格线

网格项目被放置在网格线之间。三列网格有四条列线，三行网格有四条行线。

![A three-by-three grid with numbered row and column lines](../../images/08_css_grid_07_01_a_3x3_grid_is_shown_and_an_animation_plays_that_shows_how_the_3_columns_have_lin.png)

![Column line numbering](../../images/08_css_grid_07_02_grid_lines_demo_cols.png)

![Row line numbering](../../images/08_css_grid_07_03_grid_lines_demo_rows.png)

## 正数与负数编号

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, 6rem);
}

.wide {
  grid-column: 1 / 3;
}

.full-width {
  grid-column: 1 / -1;
}
```

`1 / 3` 从第 1 条线开始，在第 3 条线停止，因此跨越两列。终止线本身不包含在区域内。

负数从**显式网格**的末端向前计数：`-1` 是最后一条显式网格线。它很适合跨越整套显式模板，但并不表示“最后一条隐式网格线”。

## 简写与跨越范围

```css
.tile {
  grid-column: 2 / span 2;
  grid-row: span 2;
}
```

`span 2` 表示从已经确定的另一端跨越两条轨道。如果只指定跨越数量，自动放置会选择起点，同时保证所需尺寸。

四值 `grid-area` 简写遵循下面的顺序：

```css
.hero {
  grid-area: 1 / 1 / 3 / 4;
  /* row-start / column-start / row-end / column-end */
}
```

命名区域同样使用 `grid-area`，因此描述性名称通常比四个数字更清晰。

## 命名网格线

网格线名称可以记录结构边界：

```css
.article-grid {
  display: grid;
  grid-template-columns:
    [full-start] minmax(1rem, 1fr)
    [content-start] minmax(0, 42rem)
    [content-end] minmax(1rem, 1fr)
    [full-end];
}

.article-grid > * {
  grid-column: content-start / content-end;
}

.article-grid > .full-bleed {
  grid-column: full-start / full-end;
}
```

一条网格线可以有多个名称，同一个名称也可以出现在多条线上。

```css
.calendar {
  grid-template-columns: repeat(7, [day-start] 1fr [day-end]);
}

.weekend {
  grid-column: day-start 6 / day-end 7;
}
```

`day-start 6` 表示第六条名为 `day-start` 的网格线，而不是编号 6 的网格线。

## 自动放置与部分定位

我们可以固定一个轴，让另一个轴保持自动：

```css
.notice {
  grid-column: 2 / -1;
  grid-row: auto;
}
```

项目始终占据选定的列；自动放置算法会寻找第一个能容纳它的行。

## 练习

对于一份四列网格，分别写出以下定位：

1. 跨越所有显式列；
2. 自动放置，同时跨越两列；
3. 位于最后一条显式列；
4. 跨越第 2、3 行。

```css
.all-columns {
  grid-column: 1 / -1;
}

.two-columns {
  grid-column: span 2;
}

.last-column {
  grid-column: -2 / -1;
}

.two-rows {
  grid-row: 2 / 4;
}
```

当定位代码难以理解时，应给重要边界命名，或使用合法的矩形区域模板。网格线编号只是坐标，不代表含义。
